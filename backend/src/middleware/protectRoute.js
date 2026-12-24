import { clerkClient, getAuth } from "@clerk/express";
import User from "../models/User.js";

export async function protectRoute(req, res, next) {
  const { userId } = getAuth(req);
  if (!userId) return res.status(401).json({ message: "Please sign in to access your workspace." });

  try {
    let user = await User.findOne({ clerkId: userId });
    if (!user) {
      const profile = await clerkClient.users.getUser(userId);
      const email = profile.emailAddresses.find(address => address.id === profile.primaryEmailAddressId)?.emailAddress;
      if (!email) return res.status(422).json({ message: "Add a primary email to your account to start a session." });
      const name = [profile.firstName, profile.lastName].filter(Boolean).join(" ") || profile.username || email.split("@")[0];
      user = await User.findOneAndUpdate({ clerkId: userId }, {
        $setOnInsert: { email, name, profileImage: profile.imageUrl }
      }, { upsert: true, new: true, runValidators: true });
    }
    req.user = user;
    next();
  } catch (error) {
    console.error("Workspace profile unavailable:", error.name);
    res.status(503).json({ message: "Your workspace profile could not be loaded. Please try again." });
  }
}