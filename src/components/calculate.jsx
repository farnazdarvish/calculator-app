import { useState } from "react";
import Display from "./display";
import Button from "./button";

function Calculate() {
    const [input, setInput] = useState("");
    const handleClick = (value) => {
        if (value === "×") value = "*";
        if (value === "÷") value = "/";
        if (value === "−") value = "-";
        if (value === "±") {
            if (input.startsWith("-")) {
                setInput(input.slice(1));
            } else {
                setInput("-" + input);
            }
            return;
        }
        setInput((prev) => prev + value);
    };
    const handleClear = () => {
        setInput("");
    };
    const handleEqual = () => {
        try {
            const result = eval(input);
            setInput(String(result));
        } catch {
            setInput("Error");
        }
    };

    return (
        <div className="w-[340px] h-[520px] bg-gradient-to-br from-[#0f172a] to-[#1e293b] p-5 rounded-[30px] shadow-[0_20px_60px_rgba(0,0,0,0.7)]">

            <Display value={input} />
            {/* 🔥 اینجا دکمه‌ها */}
            <div className="grid grid-cols-4 gap-3 mt-3">

                <Button label="C" onClick={handleClear} />
                <Button label="±" onClick={handleClick} />
                <Button label="%" onClick={handleClick} />
                <Button label="÷" variant="op" onClick={handleClick} />

                <Button label="7" onClick={handleClick} />
                <Button label="8" onClick={handleClick} />
                <Button label="9" onClick={handleClick} />
                <Button label="×" variant="op" onClick={handleClick} />

                <Button label="4" onClick={handleClick} />
                <Button label="5" onClick={handleClick} />
                <Button label="6" onClick={handleClick} />
                <Button label="−" variant="op" onClick={handleClick} />

                <Button label="1" onClick={handleClick} />
                <Button label="2" onClick={handleClick} />
                <Button label="3" onClick={handleClick} />
                <Button label="+" variant="op" onClick={handleClick} />

                <Button label="0" wide onClick={handleClick} />
                <Button label="." onClick={handleClick} />
                <Button label="=" variant="equal" onClick={handleEqual} />

            </div>

        </div>
    );
}

export default Calculate;