import React, { useState } from "react";
import { Form } from "react-bootstrap";

export function EditMode(): React.JSX.Element {
    const [editMode, setEditMode] = useState<boolean>(false);
    const [name, setName] = useState<string>("Your Name");
    const [isStudent, setIsStudent] = useState<boolean>(true);

    return (
        <div>
            <h3>Edit Mode</h3>

            <Form.Check
                type="switch"
                label="Edit Mode"
                checked={editMode}
                onChange={(event) => {
                    setEditMode(event.target.checked);
                }}
            />

            {editMode ? (
                <div>
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                        type="text"
                        value={name}
                        onChange={(event) => {
                            setName(event.target.value);
                        }}
                    />

                    <div>
                        <input
                            type="checkbox"
                            id="student-checkbox"
                            checked={isStudent}
                            onChange={(event) => {
                                setIsStudent(event.target.checked);
                            }}
                        />
                        <label htmlFor="student-checkbox">Student</label>
                    </div>
                </div>
            ) : (
                <div>
                    {name} is {isStudent ? "" : "not "}a student
                </div>
            )}
        </div>
    );
}