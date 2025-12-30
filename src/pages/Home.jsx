import Container from "../components/common/Container";
import Section from "../components/common/Section";
import Card, { CardBody, CardDesc, CardImage, CardTitle } from "../components/common/Card";

const dummy = [
  { id: 1, title: "제주도", desc: "겨울에도 따뜻한 섬 여행" },
  { id: 2, title: "부산", desc: "바다와 야경" },
  { id: 3, title: "경주", desc: "역사와 감성" },
  { id: 4, title: "강릉", desc: "커피와 해변" },
];

const Home = () => {
  return (
    <>
      <Section padding="28px">
        <Container>
          <h1 style={{ margin: "10px 0 6px 0", fontSize: 28 }}>한국의 여행지를 찾아보세요</h1>
          <p style={{ margin: 0, color: "#717171" }}>지역별 추천 관광지와 여행 코스를 소개합니다.</p>
        </Container>
      </Section>

      <Section>
        <Container>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {dummy.map((p) => (
              <Card key={p.id}>
                <CardImage />
                <CardBody>
                  <CardTitle>{p.title}</CardTitle>
                  <CardDesc>{p.desc}</CardDesc>
                </CardBody>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
};

export default Home;
