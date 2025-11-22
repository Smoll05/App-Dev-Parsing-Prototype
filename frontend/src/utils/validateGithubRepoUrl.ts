function validateGithubRepoUrl(url: string): boolean {
    const re = /^(?:https:\/\/github\.com\/)?[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

    if(url === "" || url == null) {
        return false;
    } 

    return re.test(url);
}

export default validateGithubRepoUrl;

