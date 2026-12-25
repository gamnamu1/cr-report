import type { Metadata } from "next";
import localFont from "next/font/local";

import { SiteFooter } from "@/components/SiteFooter";
import { ANALYZE_PUBLIC } from "@/lib/flags";
import EssayControls from "./EssayControls";
import "./essay.css";

const maruBuri = localFont({
  src: [
    {
      path: "../../../public/fonts/MaruBuri-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/fonts/MaruBuri-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  display: "swap",
  fallback: ["Noto Serif KR", "serif"],
});

export const metadata: Metadata = {
  title: "언어, 관계, 질서··· — Critical Readers",
  alternates: { canonical: "/declaration/essay" },
};

export default function EssayPage() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-gradient-to-br from-navy-50 via-white to-amber-50">
      <main className="flex-1">
        <div className="crEssay">
          <article className={maruBuri.className}>
            <h1 className="wordTitle" aria-label="언어, 관계, 질서···">
              <button type="button" className="wordToggle" data-key="language" aria-pressed="false" aria-label="언어 강조" title="본문에서 ‘언어’ 강조 켜기·끄기">언어,</button>{" "}
              <button type="button" className="wordToggle" data-key="relation" aria-pressed="false" aria-label="관계 강조" title="본문에서 ‘관계’ 강조 켜기·끄기">관계,</button>{" "}
              <button type="button" className="wordToggle" data-key="order" aria-pressed="false" aria-label="질서 강조" title="본문에서 ‘질서’ 강조 켜기·끄기">질서···</button>
            </h1>
            <section className="chapter" id="c1">
              <h2>1.</h2>
              <p>왜 해는 아침마다{" "}<span className="endWithAudio">다시 떠오를까요?{" "}<button type="button" className="mediaButton listenButton" aria-pressed="false" aria-controls="essayAudio" aria-label="에세이 낭독 듣기" title="에세이 낭독 듣기">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path className="speakerIcon" d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                  <path className="pauseIcon" d="M6 5h4v14H6zm8 0h4v14h-4z" />
                </svg>
              </button></span><span id="audioStatus" role="status" aria-live="polite" className="mediaStatus"></span><audio id="essayAudio" preload="metadata" src="/audio/cr-essay-paced.mp3"></audio></p>
              <p>고대 이집트 신화에서 태양신 라(Ra)는 배를 타고 하늘을 건넙니다. 저녁이면 지하 세계로 들어가 어둠을 지나고, 아침이면 다시 태어납니다. 이집트인들은 이 순환 덕분에 세계의 <span data-word="order">질서</span>가 유지된다고 믿었습니다.</p>
              <p>그리고 땅 위의 왕은 태양신의 아들이라 불렸습니다. 신이 우주의 <span data-word="order">질서</span>를 유지하듯, 왕은 인간 사회의 <span data-word="order">질서</span>를 지키는 존재로 여겨졌습니다. 해가 뜨고 지는 이유를 설명하는 신화는 왕이 다스리는 이유까지 설명해 주었습니다.</p>
              <p>인간은 <span data-word="language">언어</span>로 세계를 이해하고, 그 이해를 다른 사람들과 공유해 왔습니다. 왜 비가 내리는지, 왜 사람이 죽는지, 어떻게 함께 살아야 하는지. 이 물음에 대한 답은 신화와 종교, 철학과 도덕에 담겨 여러 세대에 전해졌고, 공동체의 <span data-word="order">질서</span>를 이루는 토대가 되었습니다.</p>
              <p>우리는 이미 만들어진 <span data-word="order">질서</span> 속에 태어납니다. 말을 배우면서 무엇이 옳고 그른지, 무엇을 가치 있게 여겨야 하는지, 다른 사람과 어떻게 <span data-word="relation">관계</span> 맺어야 하는지도 함께 배웁니다. 그렇게 받아들인 가치관으로 세상을 바라보다 보면, 인간이 만들어 낸 사회의 <span data-word="order">질서</span>도 자연의 <span data-word="order">질서</span>처럼 당연하게 여겨집니다.</p>
              <p>그런데 누가 그 <span data-word="order">질서</span>를 설명하고 규정해 왔을까요?</p>
            </section>
            <section className="chapter" id="c2">
              <h2>2.</h2>
              <p>중세 유럽에서 라틴어 성서를 직접 읽을 수 있는 사람은 많지 않았습니다. 대다수의 사람들은 신의 뜻을 이해하기 위해 성직자의 설교와 해석에 의존해야 했습니다.</p>
              <p>15세기 중엽, 구텐베르크의 인쇄술은 이 <span data-word="relation">관계</span>를 흔들었습니다. 책을 대량으로 찍어낼 수 있게 되면서 각 지역의 <span data-word="language">언어</span>로 번역된 성서와, 교회를 비판하는 글이 널리 퍼졌습니다.</p>
              <p>성서를 자신의 <span data-word="language">언어</span>로 접하게 된 사람들은 그 안에서 무엇을 읽어냈을까요?</p>
              <p>1525년 독일 농민들은 그리스도가 신분에 <span data-word="relation">관계</span>없이 모든 인간을 구원했다는 성서의 가르침을 근거로, 농노제 폐지 등을 요구하는 ‘열두 개 조항’<sup><a className="ref" id="ref1" href="#note1" data-open="1" aria-label="미주 1, 1525년 독일 농민들의 ‘열두 개 조항’">1</a></sup>을 인쇄해 배포했습니다. 농민들은 기존 <span data-word="order">질서</span>를 뒷받침해 온 성서에서 그 <span data-word="order">질서</span>를 바꿔야 할 이유를 찾았습니다. 그러나 영주들은 농민들의 봉기를 무력으로 진압했습니다. 교회가 해석을 독점하던 시대는 끝났지만, 무엇이 올바른 <span data-word="order">질서</span>인지 정하는 힘은 여전히 교회와 세속 군주들 손에 있었습니다.</p>
              <p>인쇄술이 보여 준 이 장면은 이후 역사에서도 다른 모습으로 되풀이됩니다. <button className="term" type="button" aria-expanded="false" aria-controls="tip0" data-tip="0" aria-describedby="tipText0">법복 귀족</button>과 자본가, 엘리트 관료와 여론을 움직이는 거대 언론, 그리고 오늘날의 디지털 플랫폼 기업까지. 새로운 <span data-word="language">언어</span> 기술이 등장할 때마다 기존 독점에 균열이 생겼고, 그 틈을 메운 것은 또 다른 권력이었습니다.</p>
              <p>이들은 무엇을 지식으로 인정할지, 수많은 정보 가운데 무엇을 보여 줄지 결정했습니다. 그 힘으로 세계관을 설계하고, 사람과 사람, 사람과 세계가 맺는 <span data-word="relation">관계</span>를 설정해 왔습니다.</p>
              <p>권력은 시대마다 모습을 바꿔 왔지만, 정작 그 <span data-word="order">질서</span> 속에서 살아가는 평범한 사람들에게 그 힘이 온전히 돌아간 적은 없습니다. 세계를 해석하고 규정하는 소수와, 누군가 먼저 해석해 놓은 세계를 받아들이며 살아가는 다수. 기술이 바뀌어도 이 오래된 구도만큼은 그대로입니다.</p>
              <p>그리고 지금, 또다시 새로운 <span data-word="language">언어</span> 기술이 등장했습니다. 이번에는 그 힘이 누구에게 돌아갈까요?</p>
            </section>
            <section className="chapter" id="c3">
              <h2>3.</h2>
              <p>인간은 지식과 경험을 문자로 기록해 다음 세대에 전해 왔습니다. 인쇄술은 그렇게 기록된 <span data-word="language">언어</span>를 멀리 퍼뜨렸고, 인터넷은 세계 곳곳에 흩어진 <span data-word="language">언어</span>를 연결했습니다.</p>
              <p>이렇게 축적된 방대한 기록을 학습해 새로운 문장을 만들어내는 기술이 등장했습니다. 거대<span data-word="language">언어</span>모델, LLM입니다.</p>
              <p><span data-word="language">언어</span>모델은 단어들을 <button className="term" type="button" aria-expanded="false" aria-controls="tip1" data-tip="1" aria-describedby="tipText1">다차원 공간의 좌표</button>로 나타내고, 맥락에 따라 단어들이 어떤 <span data-word="relation">관계</span>를 맺는지 학습합니다. 그런데 인간이 남긴 <span data-word="language">언어</span>에는 단어와 단어 사이의 <span data-word="relation">관계</span>뿐 아니라 인간이 세계와 맺어 온 <span data-word="relation">관계</span>도 반영되어 있습니다.<sup><a className="ref" id="ref2" href="#note2" data-open="2" aria-label="미주 2, 언어모델에 대한 다양한 관점">2</a></sup></p>
              <p>법률 문서는 사람들 사이의 권리와 의무를 규정하고, 종교 문헌은 인간과 신의 <span data-word="relation">관계</span>를 이야기하며, 학술 논문은 세계의 여러 현상이 어떻게 연결되어 있는지 설명합니다. 우리가 쌓아 온 지식과 지혜도, 오랜 관습과 편견도 <span data-word="language">언어</span> 곳곳에 녹아 있습니다.</p>
              <p><span data-word="language">언어</span>모델은 이러한 <span data-word="language">언어</span>를 학습하고, 우리의 질문에 맞춰 ‘설명을 구성’합니다. 인간이 수천 년에 걸쳐 축적해 온 <span data-word="language">언어</span>적 유산을 활용하는 새로운 방식이 생겨난 것입니다.</p>
              <p>이 기술은 지식을 매개로 인간이 서로 맺어 온 <span data-word="relation">관계</span>에도 변화를 가져올 수 있습니다.</p>
              <p>가르치는 사람과 배우는 사람, 전문가와 비전문가, 숙련자와 비숙련자. 오랜 교육과 훈련을 통해 얻을 수 있었던 지식과 능력의 일부를 이제는 <span data-word="language">언어</span>모델의 도움으로 활용할 수 있습니다. 누군가의 설명에 의존해야 했던 사람도 그 설명의 근거를 찾아보고, 다른 관점에서 검토하며, 자신의 생각을 논리적으로 펼칠 수 있게 되었습니다.</p>
              <p>하지만 여기서 한 가지 짚어 볼 점이 있습니다.</p>
              <p><span data-word="language">언어</span>모델이 학습한 자료는 인류가 남긴 기록의 일부입니다. 시대와 지역, <span data-word="language">언어</span>와 문화에 따라 남아 있는 기록의 양은 다릅니다. 기록되지 못한 지식과 경험도 많습니다. 누가 더 많이 말하고 기록할 수 있었는지, 누구의 말이 더 널리 받아들여졌는지. 기존 권력<span data-word="relation">관계</span>는 이처럼 학습 데이터에도 흔적을 남깁니다. 그 흔적은 <span data-word="language">언어</span>모델의 응답을 통해 다시 우리의 생각과 판단에 영향을 미칠 수 있습니다.</p>
              <p>또한 <span data-word="language">언어</span>모델을 개발하는 과정에는 수많은 판단이 개입합니다. 어떤 답변을 더 바람직한 것으로 평가할 것인지, 모델이 어떤 기준에 따라 응답하도록 조정할 것인지는 주로 이 기술을 개발하는 집단이 결정합니다.</p>
              <p>오랫동안 전문가 집단에 집중되어 있던 <span data-word="language">언어</span>적 능력의 일부를 이제 더 많은 사람이 활용할 수 있게 되었습니다. 동시에 그 능력을 제공하는 기술에 대한 통제권은 소수의 거대 기술기업에 집중될 수 있습니다.</p>
              <p><span data-word="language">언어</span>모델은 기존의 세계관과 사회<span data-word="order">질서</span>를 강화하는 수단이 될 수도, 그 세계관을 비판하고 다른 <span data-word="order">질서</span>를 상상하는 도구가 될 수도 있습니다.</p>
              <p>인간이 <span data-word="language">언어</span>를 통해 맺어 온 <span data-word="relation">관계</span>는 이미 달라지기 시작했습니다. 그러나 그 변화가 어떤 사회적 <span data-word="order">질서</span>로 이어질지, 우리는 아직 알지 못합니다.</p>
            </section>
            <section className="chapter" id="c4">
              <h2>4.</h2>
              <p>투표지 한 장에는 수많은 사람들의 목소리가 담겨 있습니다. 평범한 사람도 공동체의 일을 함께 결정할 수 있어야 한다는 생각, 가난한 사람의 한 표와 부유한 사람의 한 표가 똑같은 무게를 가져야 한다는 생각. 사람들은 그 생각을 현실로 만들기 위해 오랫동안 싸워 왔습니다.</p>
              <p>이제 우리는 그렇게 얻은 한 표를 해가 뜨고 지는 일만큼이나 당연하게 여깁니다. 한때 가장 대담했던 상상이, 어느새 상식이 된 것입니다.</p>
              <p>오늘 우리의 상상이 새로운 <span data-word="order">질서</span>를 만듭니다. 그런데··· 우리는 정말 자유롭게 다른 세계를 상상하고 있을까요? 그리고 그 세계를 만들어 가는 일에 얼마나 참여할 수 있을까요?</p>
            </section>
            <div className="videoRow">
              <button type="button" className="mediaButton watchButton" data-video-src="https://player.vimeo.com/video/1257948148?h=47dc0fea8c" aria-label="에세이 영상" title="에세이 영상" aria-haspopup="dialog" aria-controls="essayVideoDialog">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2.25" y="4.75" width="19.5" height="14.5" rx="2.4" fill="none" stroke="currentColor" strokeWidth="1.7" />
                  <path d="M10 8.35v7.3L16.2 12Z" />
                </svg>
              </button>
            </div>
          </article>
          <dialog id="essayVideoDialog" className="videoDialog" aria-label="에세이 영상">
            <button type="button" className="dismiss" aria-label="영상 창 닫기">
              <svg viewBox="0 0 22 22" aria-hidden="true"><path d="M1 1 21 21M21 1 1 21" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
            </button>
            <div className="videoMount" />
          </dialog>
          <section id="notes" className="notes" aria-label="미주">
            <details id="note1">
              <summary><span className="seq">01</span><span>1525년 독일 농민들의 ‘열두 개 조항’</span><i aria-hidden="true"></i></summary>
              <div className="inner">
                <div className="bar"><a className="return" href="#ref1" data-back="1"><span aria-hidden="true">↑</span> 본문으로 돌아가기</a>
                </div>
                <p>1525년 3월, 독일 남부 슈바벤 농민들의 요구를 담은 ‘열두 개 조항’이 아우크스부르크에서 처음 인쇄됐습니다. 여러 도시의 인쇄소가 잇달아 이 글을 찍어 냈습니다. 두 달 사이에 봉기가 일어난 각지로 약 2만 5천 부가 퍼진 것으로 추정됩니다. 농민들이 모인 자리에서 누군가 이 글을 소리 내어 읽으면, 글을 모르는 이들도 그 내용을 들을 수 있었습니다.</p>
                <p>제3조에서 농민들은 그리스도가 신분에 관계없이 모든 사람을 구원했다며 이렇게 썼습니다. “그러므로 우리가 자유로워야 한다는 것도, 우리가 자유를 바라는 것도 성서의 가르침에 부합한다.” 자신들이 농노로 살아야 한다면 그 근거를 성서에서 보여 달라고 요구했습니다.</p>
                <p>마지막 제12조에서 농민들은 자신들의 요구에도 같은 기준을 적용했습니다. 성서의 가르침에 어긋나는 조항이 있음을 분명히 밝혀 준다면 “그런 조항은 기꺼이 철회하겠다”라고 했습니다.</p>
              </div>
            </details>
            <details id="note2">
              <summary><span className="seq">02</span><span>언어모델에 대한 다양한 관점</span><i aria-hidden="true"></i></summary>
              <div className="inner">
                <div className="bar"><a className="return" href="#ref2" data-back="2"><span aria-hidden="true">↑</span> 본문으로 돌아가기</a>
                </div>
                <p>누군가는 언어모델을 ‘확률적 앵무새’라고 말합니다. 또 어떤 이들은 이 기술의 도움으로 인류가 오랫동안 풀지 못한 문제를 해결할 수 있으리라 기대합니다.</p>
                <p>코끼리의 다리를 만진 사람은 기둥을, 귀를 만진 사람은 부채를 떠올렸다고 합니다. 저마다 손에 닿은 것을 정확히 설명해도, 어느 한 사람 이야기만 듣고는 코끼리의 모습을 온전히 그리기 어렵습니다.</p>
                <p>아래 여덟 가지 관점도 저마다 짚는 곳이 다릅니다. 언어모델이 어떻게 답을 만들어 내는지 묻는 이들이 있는가 하면, 그 답을 받아 든 사람에게 무슨 일이 일어나는지 묻는 이들도 있습니다.</p>
                <p>이 에세이는 헨리 패럴과 앨리슨 고프닉의 관점에서 출발했습니다. 이들은 2025년 《사이언스》에 기고한 글에서 거대 언어모델을 지식의 공유와 활용 방식을 바꾸는 ‘사회·문화적 기술’로 보았습니다. 사람들이 지식을 나누고 활용하는 방식을 바꾼다는 것입니다.</p>
                <p>우리는 이 관점에서 한 걸음 더 나아가 이렇게 묻습니다.</p>
                <p>&quot;인간이 맺어 온 관계가 언어에 담기는 거라면, 그 언어를 학습한 기술은 다시 사람들 사이의 관계를 어떻게 바꿔 놓을까?&quot;</p>
                <div className="noteDivider" aria-hidden="true" />
                <ol className="entries" aria-label="언어모델에 대한 다양한 관점" role="list">
                  <li className="entry">
                    <span className="num" aria-hidden="true">01.</span>
                    <div>
                      <h3>언어의 확률 모형</h3>
                      <p>언어모델은 글을 ‘토큰’이라는 작은 단위로 나누어 다룹니다. 단어나 단어의 일부, 문장 부호 등이 하나의 토큰이 될 수 있습니다. 수많은 글에서 다음에 올 토큰을 예측하는 과정을 거듭하며 언어의 규칙성을 익힙니다. 문장을 만들 때는 앞에 나온 말을 바탕으로 다음에 올 수 있는 토큰마다 확률을 매깁니다. 그 확률에 따라 하나를 골라 덧붙이고, 달라진 맥락에서 다시 확률을 계산합니다. 그렇게 토큰이 모여 문장이 되고, 문장이 모여 한 편의 글이 <span className="sourceTail">됩니다.<a className="sourceLink" href="https://oecs.mit.edu/pub/zp5n8ivs/" target="_blank" rel="noopener noreferrer" aria-label="관점 01 출처 · 언어의 확률 모형 · 언어의 확률 모형 · MIT Open Encyclopedia of Cognitive Science (새 탭)" title="언어의 확률 모형 · MIT Open Encyclopedia of Cognitive Science">↗</a></span></p>
                    </div>
                  </li>
                  <li className="entry">
                    <span className="num" aria-hidden="true">02.</span>
                    <div>
                      <h3>확률적 앵무새</h3>
                      <p>언어학자 에밀리 벤더와 컴퓨터과학자 팀닛 게브루 등은 2021년 발표한 <a className="inlineSource" href="https://doi.org/10.1145/3442188.3445922" target="_blank" rel="noopener noreferrer" aria-label="논문 · 에밀리 벤더 외 · 확률적 앵무새에 관한 논문 (새 탭)" title="에밀리 벤더 외 · 확률적 앵무새에 관한 논문">논문</a>에서 언어모델을 ‘확률적 앵무새’에 비유했습니다. 기계가 말의 뜻을 이해하지 못해도, 어떤 말이 어떻게 이어지는지에 관한 확률 정보만으로 사람이 쓴 듯한 문장을 만들어 낼 수 있다고 보았습니다.</p>
                      <p>이들은 우리가 글을 읽는 방식에도 주목했습니다. 우리는 글을 읽으면서 글쓴이가 무슨 생각으로 그런 말을 했는지 자연스레 헤아립니다. 언어모델이 내놓은 문장도 매끄러우면 기계가 우리에게 무언가를 전하려 한다고 여기기 쉽습니다. 연구진은 이런 글이 널리 퍼져도 정작 그 내용을 책임질 사람이나 기관이 없을 수 있다고 <span className="sourceTail">경고했습니다.<a className="sourceLink" href="https://www.cs.ucdavis.edu/~koehl/Teaching/ECS088/PDF_files/Gebru_21.pdf" target="_blank" rel="noopener noreferrer" aria-label="관점 02 출처 · 확률적 앵무새 · 에밀리 벤더 외 · 확률적 앵무새에 관한 논문 원문 (PDF) (새 탭)" title="에밀리 벤더 외 · 확률적 앵무새에 관한 논문 원문 (PDF)">↗</a></span></p>
                    </div>
                  </li>
                  <li className="entry">
                    <span className="num" aria-hidden="true">03.</span>
                    <div>
                      <h3>웹의 흐릿한 JPEG</h3>
                      <p>소설가 테드 창은 2023년 《뉴요커》에 기고한 <a className="inlineSource" href="https://www.newyorker.com/tech/annals-of-technology/chatgpt-is-a-blurry-jpeg-of-the-web" target="_blank" rel="noopener noreferrer" aria-label="글 · 테드 창 · ChatGPT Is a Blurry JPEG of the Web (새 탭)" title="테드 창 · ChatGPT Is a Blurry JPEG of the Web">글</a>에서 챗GPT를 웹의 모든 글을 압축해 담은 흐릿한 JPEG 사진에 비유했습니다. 사진을 압축하면 전체 윤곽은 남아도 세부는 흐려집니다. 챗GPT도 글의 요지를 전하면서 세부 내용을 바꾸거나 없던 내용을 그럴듯하게 지어내기도 합니다. 사진에서는 흐릿한 곳이 눈에 띄지만, 문장은 틀린 대목도 매끄럽게 읽힙니다.</p>
                      <p>심리학자 니컬러스 버트릭은 2024년 발표한 <a className="inlineSource" href="https://doi.org/10.1016/j.tics.2024.01.001" target="_blank" rel="noopener noreferrer" aria-label="논문 · 니컬러스 버트릭 · 문화의 흔적에 관한 논문 (새 탭)" title="니컬러스 버트릭 · 문화의 흔적에 관한 논문">논문</a>에서 테드 창의 비유를 빌려 압축을 거치고도 남아 있는 것에 주목했습니다. 언어모델이 학습한 개념 사이의 관계를 살피면, 사람들이 무엇을 서로 비슷하게 여기고 무엇을 구별해 왔는지 엿볼 수 있다고 보았습니다. 다만 우리가 이렇게 들여다볼 수 있는 것은 학습 자료에 남아 있는 문화의 <span className="sourceTail">흔적입니다.<a className="sourceLink" href="https://nickbuttrick.com/files/TICS2024Preprint.pdf#page=1" target="_blank" rel="noopener noreferrer" aria-label="관점 03 출처 · 웹의 흐릿한 JPEG · 니컬러스 버트릭 · 논문 사전 공개본 (PDF) (새 탭)" title="니컬러스 버트릭 · 논문 사전 공개본 (PDF)">↗</a></span></p>
                    </div>
                  </li>
                  <li className="entry">
                    <span className="num" aria-hidden="true">04.</span>
                    <div>
                      <h3>세계의 내적 모형</h3>
                      <p>언어모델은 기호가 어떤 순서로 이어지는지 배우면서 그 기호가 가리키는 세계의 구조도 일부 익힐 수 있습니다. 케네스 리와 동료들이 2023년 학회에서 발표한 <a className="inlineSource" href="https://openreview.net/pdf/70fb51a26cffdf3304e24f4d2e803b729904fe20.pdf" target="_blank" rel="noopener noreferrer" aria-label="연구 · 케네스 리 외 · 오셀로 연구 (PDF) (새 탭)" title="케네스 리 외 · 오셀로 연구 (PDF)">연구</a>가 한 예입니다. 연구진은 ‘오셀로-GPT’라는 작은 언어모델에 보드게임 오셀로에서 돌을 놓은 위치만 차례로 알려 주고, 규칙에 맞는 다음 수를 예측하도록 훈련했습니다. 말판을 보여 주거나 게임의 규칙을 따로 가르치지는 않았습니다.</p>
                      <p>훈련을 마친 모델의 내부 계산값을 분석하자, 어느 칸이 비어 있고 어느 칸에 무슨 색 돌이 놓여 있는지 정확하게 알아낼 수 있었습니다. 연구진이 모델 내부의 말판 정보를 바꾸자 모델이 예측하는 다음 수도 달라졌습니다. 연구진은 모델 안에 오셀로라는 작은 세계의 모형이 생겼다고 보았습니다. 언어모델이 복잡한 현실 세계의 구조를 얼마나 익힐 수 있는지는 여전히 열린 <span className="sourceTail">질문입니다.<a className="sourceLink" href="https://openreview.net/pdf/70fb51a26cffdf3304e24f4d2e803b729904fe20.pdf" target="_blank" rel="noopener noreferrer" aria-label="관점 04 출처 · 세계의 내적 모형 · 케네스 리 외 · 오셀로 연구 원문 (PDF) (새 탭)" title="케네스 리 외 · 오셀로 연구 원문 (PDF)">↗</a></span></p>
                    </div>
                  </li>
                  <li className="entry">
                    <span className="num" aria-hidden="true">05.</span>
                    <div>
                      <h3>담론의 시뮬레이터</h3>
                      <p>머리 섀너핸과 동료들은 2023년 《네이처》에 발표한 <a className="inlineSource" href="https://doi.org/10.1038/s41586-023-06647-8" target="_blank" rel="noopener noreferrer" aria-label="논문 · 머리 섀너핸 외 · Role play with large language models (새 탭)" title="머리 섀너핸 외 · Role play with large language models">논문</a>에서 대화형 AI의 행동을 ‘역할 수행’으로 설명했습니다. 상대가 어떤 말을 건네느냐에 따라 배역을 조금씩 만들어 가는 즉흥극 배우와 비슷하다고 보았습니다. 배우의 대사를 배우 자신의 신념으로 받아들이기 어렵듯이, 언어모델이 내놓은 주장도 그렇게 읽어야 한다고 보았습니다.</p>
                      <p>이런 특성을 활용하면 언어모델을 다양한 담론의 시뮬레이터로 쓸 수 있습니다. 같은 사건도 누구의 처지에서 바라보느냐에 따라 무엇을 문제로 삼고 어떤 사실을 근거로 드는지가 달라집니다. 여러 역할을 맡겨 보면 익숙한 설명에 가려 있던 다른 해석이나 반론을 발견할 수도 <span className="sourceTail">있습니다.<a className="sourceLink" href="https://arxiv.org/abs/2305.16367" target="_blank" rel="noopener noreferrer" aria-label="관점 05 출처 · 담론의 시뮬레이터 · 머리 섀너핸 외 · 논문 사전 공개본 (새 탭)" title="머리 섀너핸 외 · 논문 사전 공개본">↗</a></span></p>
                    </div>
                  </li>
                  <li className="entry">
                    <span className="num" aria-hidden="true">06.</span>
                    <div>
                      <h3>대화 상대가 된 기계</h3>
                      <p>사회학자 엘레나 에스포지토는 2022년 펴낸 <a className="inlineSource" href="https://artificialcommunication.mitpress.mit.edu/" target="_blank" rel="noopener noreferrer" aria-label="《Artificial Communication》 · 엘레나 에스포지토 · Artificial Communication (새 탭)" title="엘레나 에스포지토 · Artificial Communication">《Artificial Communication》</a>에서 ‘인공소통’이라는 관점으로 인간과 기계의 관계를 살폈습니다. 기계가 인간과 같은 방식으로 생각하지 않아도, 인간이 기계와 소통하는 법을 익히면서 기계가 우리의 대화 상대가 될 수 있다고 보았습니다.</p>
                      <p>언어모델은 앞서 주고받은 말에 맞춰 대답을 이어 갑니다. 우리는 그 대답에서 뜻밖의 실마리를 얻기도 하고, 미심쩍은 대목을 짚어 다시 묻기도 합니다. 내가 던진 질문이 기계의 대답을 바꾸고, 기계의 대답이 다시 내 질문을 바꿉니다. 그렇게 대화를 이어 가다 보면 처음에는 미처 생각하지 못했던 물음에 닿을 때도 <span className="sourceTail">있습니다.<a className="sourceLink" href="https://artificialcommunication.mitpress.mit.edu/" target="_blank" rel="noopener noreferrer" aria-label="관점 06 출처 · 대화 상대가 된 기계 · 엘레나 에스포지토 · Artificial Communication (새 탭)" title="엘레나 에스포지토 · Artificial Communication">↗</a></span></p>
                    </div>
                  </li>
                  <li className="entry">
                    <span className="num" aria-hidden="true">07.</span>
                    <div>
                      <h3>인류가 축적한 지식을 나눠 쓰는 기술</h3>
                      <p>정치학자 헨리 패럴과 발달심리학자 앨리슨 고프닉 등은 2025년 《사이언스》에 기고한 <a className="inlineSource" href="https://doi.org/10.1126/science.adt9819" target="_blank" rel="noopener noreferrer" aria-label="글 · 헨리 패럴 외 · Large AI models are cultural and social technologies (새 탭)" title="헨리 패럴 외 · Large AI models are cultural and social technologies">글</a>에서 대규모 AI 모델을 ‘문화적·사회적 기술’로 바라보자고 제안했습니다. 문자와 인쇄술이 그러했듯이, 사람들이 오랜 세월 축적해 온 지식과 경험을 나눠 쓰고, 여러 사람에게 흩어져 있던 정보를 새롭게 엮을 수 있게 하는 기술이라는 것입니다.</p>
                      <p>사람들이 남긴 글에는 무엇을 알아냈는지뿐 아니라 어떤 질문을 던지고, 무엇을 근거로 결론에 이르렀는지도 담겨 있습니다. 언어모델은 이런 글에서 익힌 설명과 논증의 방식을 우리의 질문에 맞게 재구성할 수 있습니다. 언어모델과 대화를 나누는 동안 우리는 만난 적 없는 수많은 사람의 지식과 경험을 나눠 쓰는 <span className="sourceTail">셈입니다.<a className="sourceLink" href="https://www.alisongopnik.com/Papers_Alison/science.adt9819.pdf" target="_blank" rel="noopener noreferrer" aria-label="관점 07 출처 · 인류가 축적한 지식을 나눠 쓰는 기술 · 헨리 패럴 외 · 논문 원문 (PDF) (새 탭)" title="헨리 패럴 외 · 논문 원문 (PDF)">↗</a></span></p>
                    </div>
                  </li>
                  <li className="entry">
                    <span className="num" aria-hidden="true">08.</span>
                    <div>
                      <h3>언어 생산 수단</h3>
                      <p>사라 부르크하르트와 베른하르트 리더는 2024년 발표한 <a className="inlineSource" href="https://doi.org/10.1177/20539517241247839" target="_blank" rel="noopener noreferrer" aria-label="논문 · 사라 부르크하르트와 베른하르트 리더 · Foundation models are platform models (새 탭)" title="사라 부르크하르트와 베른하르트 리더 · Foundation models are platform models">논문</a>에서 여러 용도에 맞춰 쓸 수 있는 AI ‘기반 모델’이 어떻게 플랫폼으로 작동하는지 살펴보았습니다. 하나의 언어모델로 수많은 사람이 각자의 목적에 맞는 글을 쓰고, 여러 기업이 저마다 다른 서비스를 만들어 제공할 수 있습니다.</p>
                      <p>그런데 우리가 언어모델에 질문을 던지기 훨씬 전부터 그 대답에 영향을 미치는 선택들이 이루어집니다. 어떤 자료를 학습에 쓸지, 어떤 답변을 더 높이 평가할지, 어떤 응답을 제한할지, 그 기준을 정하는 이들은 주로 모델을 개발하고 운영하는 사람들입니다. 더 많은 사람이 언어 생산 수단을 나눠 쓰는 동안, 그 수단을 소유하고 통제하는 힘은 오히려 소수에게 집중될 수 <span className="sourceTail">있습니다.<a className="sourceLink" href="https://pure.uva.nl/ws/files/177272163/burkhardt-rieder-2024-foundation-models-are-platform-models-prompting-and-the-political-economy-of-ai.pdf" target="_blank" rel="noopener noreferrer" aria-label="관점 08 출처 · 언어 생산 수단 · 사라 부르크하르트와 베른하르트 리더 · 논문 원문 (PDF) (새 탭)" title="사라 부르크하르트와 베른하르트 리더 · 논문 원문 (PDF)">↗</a></span></p>
                    </div>
                  </li>
                </ol>
              </div>
            </details>
          </section>
          <nav className="bottom" aria-label="페이지 이동"><a href="#top">↑ 처음으로</a></nav>
          <aside id="tip0" className="tip" role="region" aria-label="법복 귀족 풀이" hidden><button type="button" aria-label="법복 귀족 풀이 닫기" className="dismiss">×</button>
            <h3>법복 귀족 (noblesse de robe)</h3>
            <div id="tipText0">
              <p>프랑스 혁명 전, 법관의 예복(robe)을 입는 사법·행정 관직을 사들이고 세습해 귀족이 된 이들입니다. 칼을 차던 전통 귀족과 구별됩니다. 파리 고등법원을 장악한 이들은 국왕의 칙령 등록을 거부할 수 있는 권한으로 절대왕정을 견제했습니다.</p>
              <p>그러나 왕권을 견제하던 법 해석 권력은 기존 질서를 지키는 새로운 독점이기도 했습니다. 고등법원은 법의 언어로 허용될 사상과 지식을 재단하고 가려냈습니다. 1759년에는 국왕의 허가를 받아 간행되던 《백과전서》의 판매를 금지하고 여러 계몽 저작을 불태웠으며, 1762년에는 루소의 《에밀》을 유죄로 판결해 공개 소각하고 저자에게 체포령을 내렸습니다.</p>
            </div>
          </aside>
          <aside id="tip1" className="tip" role="region" aria-label="다차원 공간의 좌표 풀이" hidden><button type="button" aria-label="다차원 공간의 좌표 풀이 닫기" className="dismiss">×</button>
            <h3>다차원 공간의 좌표</h3>
            <div id="tipText1">
              <p>언어모델은 글을 ‘토큰’이라는 작은 단위로 나눕니다. 지도 위의 한 점을 위도와 경도 두 숫자로 표시하듯, 각 토큰을 여러 숫자로 나타냅니다. 이 숫자들이 다차원 공간의 좌표입니다.</p>
              <p>언어모델은 다음에 올 토큰을 예측하는 훈련을 거치며 문맥을 반영하는 법을 배웁니다. ‘밤새 내린 눈’과 ‘아이의 맑은 눈’에서 ‘눈’은 같은 글자지만, 문맥을 반영한 좌표는 서로 다릅니다.</p>
            </div>
          </aside>
          <EssayControls />
        </div>
      </main>
      <SiteFooter analyzePublic={ANALYZE_PUBLIC} />
    </div>
  );
}
