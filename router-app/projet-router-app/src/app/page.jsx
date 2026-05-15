
  // Le composant Index, 
  // il est asynchrone il récupère les posts.
  // Composant côté serveur et va donc récupérer 
  // les données côtés serveur. 
  // On ajoute des données via l'API :
  // https://dummy.json/post?limite=5

export default async function Index(){

  // Récupération des posts
  const response = await fetch(
    "https://dummyjson.com/posts?limit=5"
  );

  // Conversion JSON
  const data = await response.json();

  return (
    <div className="bg-black text-white p-10">
      <h1>Accueil</h1>
      {data?.posts?.map(post => (
        <div key={post.id}>
          {post.title}
        </div>
      ))}
    </div>
  )
}
  // Si on a rien dans posts le ? veut dire, 
  // pas besoin d'utiliser map.

  // URL DYNAMIQUE = DOSSSIER
  // il faut donc renommer le dossier articles en [slug]
