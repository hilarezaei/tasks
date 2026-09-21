import React, { useState } from "react";

export function GiveAttempts(): React.JSX.Element {
    const [attempts, setAttempts] = useState<number>(3);
    const [requestedAttempts, setRequestedAttempts] =
        useState<string>("");

    function useAttempt() {
        if (attempts > 0) {
            setAttempts(attempts - 1);
        }
    }

    function gainAttempts() {
        const amount = parseInt(requestedAttempts);

        if (!isNaN(amount)) {
            setAttempts(attempts + amount);
        }
    }

    return (
        <div>
            <h3>Give Attempts</h3>
            <div>Attempts left: {attempts}</div>

            <input
                type="number"
                value={requestedAttempts}
                onChange={(event) => {
                    setRequestedAttempts(event.target.value);
                }}
            />

            <button onClick={useAttempt} disabled={attempts === 0}>
                use
            </button>

            <button onClick={gainAttempts}>gain</button>
        </div>
    );
}