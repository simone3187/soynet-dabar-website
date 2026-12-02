export default function CloudProductImage({english=false}) {
  return <div className="cloud-product-image"><img src="/images/cloud-lecture.webp" alt={english?'Illustration of a lecture participant following interpretation on a smartphone':'강의 중 스마트폰으로 통역을 확인하는 이용자의 예시 이미지'}/><span>{english?'Illustrative image':'활용 예시 이미지'}</span></div>;
}
