import Link from "next/link";
import { useRouter } from "next/router";

export default function Article() {

    const router = useRouter();
    const { slug } = router.query;

    console.log(slug);

    return (
        <div>
            <Link href="/">Accueil</Link>
            <h1>{slug}</h1>
        </div>
    );
}