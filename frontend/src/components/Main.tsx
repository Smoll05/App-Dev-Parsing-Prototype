import { useState } from "react";
import RepositoryInput from "./RepositoryInput";

function Main() {
    const [parsedCode, setParsedCode] = useState<Record<string, any>>({});

    return (
        <main className="flex flex-1 p-6">
            <div className="flex flex-col justify-center items-center w-full max-w-[800px] m-auto">
                <RepositoryInput setParsedCode={setParsedCode}/>
            </div>
        </main>
    )
}

export default Main;