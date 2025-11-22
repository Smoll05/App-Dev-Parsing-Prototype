import { useState } from "react";
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { HashLoader } from "react-spinners";
import validateGithubRepoUrl from "../utils/validateGithubRepoUrl";

function RepositoryInput(props: any) {
    const [url, setUrl] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setLoading(true);
        const response = await fetch("http://localhost:5000/process-repo", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ url }),
        });

        const json = await response.json();
        props.setParsedCode(json);
        setUrl("");
        setLoading(false);
        console.log(json.content);
  };

    return (
        <div className="flex flex-col justify-center items-center gap-8 w-full text-center">
            { !loading ? (
                <>
                    <h2 className="text-3xl block">Add A Codebase To Parse</h2>
                    <form onSubmit={handleSubmit} className="flex w-[640px] items-center gap-2">
                        <Input 
                            id="urlInput" 
                            onChange={(e) => setUrl(e.target.value)}
                            type="url" 
                            placeholder="GitHub repository (e.g., owner/repo or https://github.com/owner/repo)" 
                            className="rounded-l-full text-xl p-4 h-14 mb-1 shadow-lg" 
                            name="url"
                        />
                        <Button 
                            id="urlBtn" 
                            type="submit" 
                            className="rounded-r-full h-14 cursor-pointer mb-1 shadow-lg"
                            disabled={!validateGithubRepoUrl(url)}>
                                Parse
                        </Button>
                    </form>
                </>
            ) : (
                <>
                    <h2 className="text-2xl block">Parsing File...</h2>
                    <HashLoader
                        size={80}
                        aria-label="Loading Spinner"
                        data-testid="loader"/>
                </>
            )}
        </div>
    )
}

export default RepositoryInput;