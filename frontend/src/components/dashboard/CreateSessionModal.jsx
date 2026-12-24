import { useEffect, useRef } from "react";
import { Check, Terminal, Users, LoaderIcon, PlusIcon } from "lucide-react";
import { PROBLEMS } from "../../data/problems";

function CreateSessionModal({
  isOpen,
  onClose,
  roomConfig,
  setRoomConfig,
  onCreateRoom,
  isCreating,
  error,
}) {
  const problems = Object.values(PROBLEMS);

  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    if (isOpen) element.showModal();
    else element.close();
    return () => element.close();
  }, [isOpen]);

  return (
    <dialog ref={dialog} className="room-picker" aria-labelledby="picker-title"
      onCancel={(event) => { event.preventDefault(); if (!isCreating) onClose(); }}
      onClick={(event) => { if (event.target === dialog.current && !isCreating) onClose(); }}>
      <div>
        <header><Terminal size={24} /><h2 id="picker-title">Create a session</h2>
          <p><Users size={15} /> 1 host &amp; 1 participant</p>
        </header>
        <div className="picker-body">
        <fieldset disabled={isCreating}>
          <legend>Choose a coding problem</legend>
          {problems.map((problem) => (
            <label key={problem.id} className="picker-option">
              <input type="radio" name="room-problem" checked={roomConfig.problem === problem.title}
                onChange={() => setRoomConfig({ problem: problem.title, difficulty: problem.difficulty })} />
              <span className="picker-check"><Check size={13} /></span>
              <strong>{problem.title}</strong><small>{problem.difficulty}</small>
            </label>
          ))}
        </fieldset>
        {error && (
          <p role="alert" className="mt-4 text-error">
            {error.response?.data?.message || (error.response
              ? "Session creation failed. Please try again."
              : "Could not confirm session creation. Check Active Sessions before trying again.")}
          </p>
        )}

        <div className="modal-action">
          <button className="btn btn-ghost" disabled={isCreating} onClick={onClose}>
            Cancel
          </button>

          <button
            className="btn btn-primary gap-2"
            onClick={onCreateRoom}
            disabled={isCreating || !roomConfig.problem}
          >
            {isCreating ? (
              <LoaderIcon className="size-5 animate-spin" />
            ) : (
              <PlusIcon className="size-5" />
            )}

            {isCreating ? "Creating..." : "Create"}
          </button>
        </div>
      </div>
      </div>
    </dialog>
  );
}
export default CreateSessionModal;
