export default async function Article(props) {

  const { slug } = await props.params;

  return (
    <div>
      <h1>{slug}</h1>
    </div>
  );
}