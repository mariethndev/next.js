"use client";

import { useFormStatus } from "react-dom";

export default function Button({ children, onClick }){

    // variable
    const { pending } = useFormStatus();

    return (

        <button
            type="submit"
            disabled={pending}
            onClick={onClick}
            className="
                px-4 
                py-3 
                disabled:cursor-not-allowed 
                disabled:bg-opacity-85 
                bg-blue-500 
                text-white 
                rounded-3xl
            "
        >

            {pending ? "Chargement..." : children}

        </button>

    )

}