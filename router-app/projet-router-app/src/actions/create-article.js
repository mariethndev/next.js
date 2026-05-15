"use server";

export const create = async (title, content) => {

    const response = await fetch("https://believemy-next-9ddd8-default-rtdb.europe-west1.firebasedatabase.app/articles.json",{
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title, content
            })
        })

    // la fonction utilise le serveur !
    // console.log(title, content);

    const data = await response.json()

    if(!response.ok){
        throw new Error("une erreur est intervenue");
    }
}
