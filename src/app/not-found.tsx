import Link from 'next/link';

// app 하위 파일에 not-found로 파일을 명하면, 자동으로 404 not found 페이지를 보여줍니다.
export default function NotFound() {
  return (
    <main>
      <h2 className="hello">찾을 수 없는 페이지입니다.</h2>
      <div className="div">
        <button>
          <Link href="/">홈화면</Link>
        </button>
      </div>
    </main>
  );
}
