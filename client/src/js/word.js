// Fetches the word of the day from the server
export async function getWord(){
    const url = "http://localhost:3000/data/word"

    try{
        const response = await fetch(url);
        if(!response.ok){
            throw new Error(`Response status: ${response.status}`)
        }
        const result = await response.json();
        return result.word;
    }catch(error){
        console.error(error.message);
    }
}
