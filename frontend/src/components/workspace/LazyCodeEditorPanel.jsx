import { lazy, Suspense } from "react";
import { EditorSkeleton } from "../loading/Skeletons";

const CodeEditorPanel = lazy(() => import("./CodeEditorPanel"));

export default function LazyCodeEditorPanel(props) {
  return (
    <Suspense fallback={<EditorSkeleton />}>
      <CodeEditorPanel {...props} />
    </Suspense>
  );
}
