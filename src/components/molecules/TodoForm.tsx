import { useState } from "react";
import TextInput from "@/components/atoms/TextInput";

type TodoFormProps = {
  onAdd: (text: string) => void;
};

const TodoForm = ({ onAdd }: TodoFormProps) => {
  const [text, setText] = useState("");

  const submit = () => {
    const value = text.trim();
    if (!value) return;
    onAdd(value);
    setText("");
  };

  return (
    <div className="border-b border-gray-200 px-4 py-3">
      <TextInput
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") submit();
        }}
        placeholder="What needs to be done?"
      />
    </div>
  );
};

export default TodoForm;
