"use client"; 

import { create } from "@/actions/create-article";
import Button from "@/app/components/Button/Button";
import { useRef } from "react";
import { toast } from "react-toastify";

export default function Create(){
       
    // ___ ETAPE 1 ___
    // utiliser un serveur action,
    // récupérer les valeurs du titre/contenu

    const title = useRef("");
    const content = useRef("");
    const form = useRef("");

    // fonction
    const prepareOnNewArticle = async () => {
        try {
            await create(
                title.current.value,
                content.current.value
            );

            form.current.reset();
            toast.success("Article ajouté avec succès");
        }
        catch(e){
            toast.error("Une erreur est survenue");
        }
    };

    return (

        <div>

            <h1 className="text-4xl font-semibold text-center">
                Créer un article
            </h1>

            <div className="w-[500px] mx-auto bg-gray-100 p-5 rounded-xl border mt-4">

                <form 
                    ref={form} 
                    action={prepareOnNewArticle}
                >

                    <div>
                        <input 
                            type="text" 
                            placeholder="Titre" 
                            ref={title}
                            className="px-4 py-2 w-full rounded border"
                        />
                    </div>

                    <div className="mt-4">
                        <textarea 
                            placeholder="Contenu" 
                            ref={content}
                            className="px-4 py-2 w-full rounded border"
                        />
                    </div>

                    <div className="flex justify-end mt-4">

                        <Button>
                            Ajouter
                        </Button>

                    </div>

                </form>

            </div>

        </div>

    )
}