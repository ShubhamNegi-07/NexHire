// Local Frontend JavaScript Execution (No External API / No Internet Needed)

const LANGUAGE_VERSIONS = {
  javascript: { language: "javascript", version: "18.15.0" },
};

/**
 * @param {string} language - programming language
 * @param {string} code - source code to executed
 * @returns {Promise<{success:boolean, output?:string, error?: string}>}
 */
export async function executeCode(language, code) {
  try {
    if (language !== "javascript") {
      return {
        success: false,
        error: `Currently, local execution only supports JavaScript. Offline mode cannot run ${language}.`,
      };
    }

    let capturedOutput = "";

    // 1. Temporarily override console.log to catch user outputs
    const originalLog = console.log;
    console.log = (...args) => {
      capturedOutput += args
        .map((arg) => (typeof arg === "object" ? JSON.stringify(arg) : arg))
        .join(" ") + "\n";
    };

    try {
      // 2. Safe local execution using the Function constructor
      const runUserCode = new Function(code);
      runUserCode();
    } catch (runtimeError) {
      // Catch any syntax or runtime errors inside user code
      console.log = originalLog; // Restore console
      return {
        success: false,
        output: runtimeError.message,
        error: runtimeError.message,
      };
    }

    // 3. Restore the original console.log
    console.log = originalLog;

    return {
      success: true,
      output: capturedOutput || "No output (Make sure to console.log your results!)",
    };
  } catch (error) {
    return {
      success: false,
      error: `Failed to execute code locally: ${error.message}`,
    };
  }
}