export function Bar({ className = "" }) {
  return <span aria-hidden="true" className={`nh-skeleton block rounded-md ${className}`} />;
}

function Placeholder({ label, className, children }) {
  return <div role="status" className={className}><span className="sr-only">{label}</span>{children}</div>;
}

export function DescriptionSkeleton() {
  return (
    <Placeholder label="Loading problem description" className="space-y-5 bg-base-200 p-6">
      <Bar className="h-9 w-2/3" /><Bar className="h-5 w-24" />
      <div className="space-y-3 rounded-xl bg-base-100 p-5"><Bar className="h-6 w-1/3" />
        <Bar className="h-4 w-full" /><Bar className="h-4 w-4/5" /></div>
    </Placeholder>
  );
}

export function EditorSkeleton() {
  return (
    <Placeholder label="Loading code editor" className="h-full w-full space-y-4 bg-neutral p-5 text-neutral-content">
      <Bar className="h-5 w-32" />
      {["w-3/5", "w-2/5 ml-4", "w-1/2 ml-4", "w-1/4"].map(width =>
        <Bar key={width} className={`h-3 ${width}`} />)}
    </Placeholder>
  );
}

export function VideoSkeleton() {
  return (
    <Placeholder label="Connecting to video" className="flex h-full min-h-64 flex-col gap-3 p-3">
      <Bar className="h-10 w-full" /><Bar className="aspect-video min-h-32 w-full flex-1" />
      <div className="flex justify-center gap-2">{[0,1,2,3].map(i => <Bar key={i} className="size-10 rounded-full" />)}</div>
    </Placeholder>
  );
}

export function SessionCardsSkeleton({ history = false }) {
  return (
    <Placeholder label={history ? "Loading session history" : "Loading live sessions"} className="space-y-4">
      {[0, 1].map(i => <div key={i} className="space-y-3 rounded-xl bg-base-200 p-4 text-base-content">
        <div className="flex items-center gap-3"><Bar className="size-12" /><Bar className="h-5 w-1/2" /></div>
        <Bar className="h-4 w-2/3" />{history && <Bar className="h-5 w-24" />}
      </div>)}
    </Placeholder>
  );
}

export function PageSkeleton({ page }) {
  const workspace = page === "problem" || page === "session";
  return (
    <div className="min-h-dvh bg-base-200 text-base-content">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Bar className="h-8 w-24" /><Bar className="h-10 w-32" />
      </div>
      {workspace ? (
        <div className={`grid gap-2 lg:h-[calc(100dvh-76px)] ${page === "session" ? "lg:grid-cols-2" : "lg:grid-cols-[2fr_3fr]"}`}>
          {page === "problem" && <DescriptionSkeleton />}
          <div className="flex min-w-0 flex-col gap-2">
            {page === "session" && <DescriptionSkeleton />}
            <div className="min-h-96 flex-1"><EditorSkeleton /></div><Bar className="h-32" />
          </div>
          {page === "session" && <VideoSkeleton />}
        </div>
      ) : (
        <Placeholder label={`Loading ${page}`} className="mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <Bar className={page === "dashboard" ? "h-64 w-full" : "h-40 w-full"} />
          {page === "dashboard" ? <>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3"><Bar className="h-14" /><Bar className="h-14" /></div>
            <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]"><SessionCardsSkeleton /><SessionCardsSkeleton history /></div>
          </> : page === "problems" ? <>
            <Bar className="h-10 w-2/3" />
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-4">
              {[0,1,2,3,4].map(i => <div key={i} className="space-y-5 rounded-xl bg-base-100 p-6">
                <div className="flex justify-between"><Bar className="size-10" /><Bar className="h-5 w-16" /></div>
                <Bar className="h-7 w-2/3" /><Bar className="h-4 w-full" /><Bar className="h-5 w-20" />
              </div>)}
            </div>
          </> : <Bar className="mx-auto h-32 w-3/4" />}
        </Placeholder>
      )}
    </div>
  );
}
