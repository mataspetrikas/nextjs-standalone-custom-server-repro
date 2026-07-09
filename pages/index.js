import Link from 'next/link';
import { useRouter } from 'next/router';

function Home({ time }) {
  const router = useRouter();
  return (
    <div>
      <div>Hello at {time}, pathname={router.pathname}, locale={router.locale}</div>
      <Link href="/other">other</Link>
      <br />
      <Link href="/" locale="de">de</Link>
      <br />
      <Link href="/" locale="fr">fr</Link>
    </div>
  );
}

Home.getInitialProps = async () => {
  return { time: new Date().toISOString() };
};

export default Home;
