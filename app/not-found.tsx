import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap notfound">
      <h1>없는 주소입니다</h1>
      <p>주소가 바뀌었거나 잘못 입력되었습니다.</p>
      <Link className="btn-primary" href="/">첫 화면으로 가기</Link>
    </div>
  );
}
