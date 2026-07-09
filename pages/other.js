import Link from 'next/link';

function Other({ time }) {
  return (
    <div>
      <div>Other page at {time}</div>
      <Link href="/">home</Link>
    </div>
  );
}

Other.getInitialProps = async () => {
  return { time: new Date().toISOString() };
};

export default Other;
