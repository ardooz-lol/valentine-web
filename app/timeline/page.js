export default function Timeline() {
  return (
    <main className="min-h-screen bg-pink-100 p-6 text-center">
      
      <h1 className="text-3xl font-bold text-pink-500 mb-8">
        Our Moments 💖
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-4 rounded-2xl shadow">
          <img
            src="/images/1.jpeg"
            alt="foto1"
            className="rounded-xl w-full h-auto"
          />
          <p className="mt-3 text-pink-500">
            First date kita 🥹
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow">
          <img
            src="/images/4.jpeg"
            alt="foto2"
            className="rounded-xl w-full h-auto"
          />
          <p className="mt-3 text-pink-500">
            Momen paling lucu 😆
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow">
          <img
            src="/images/10.jpeg"
            alt="foto3"
            className="rounded-xl w-full h-auto"
          />
          <p className="mt-3 text-pink-500">
            My fav picts everrrrrrhhhhh
            soalnya di foto ini kamu canciinya nambah 10000000% 💕
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow">
          <img
            src="/images/3.jpeg"
            alt="foto4"
            className="rounded-xl w-full h-auto"
          />
          <p className="mt-3 text-pink-500">
            Kalo kamu inget, ini the first our photobox, dan di photobox pertama ini kamu inget gaa kalo kita masih kaku banget buat pose kek gimana xixixii😆
            dann jadilah seada-adanya wkwkwkwkw, tapi gapapaa itu tetep jadi pose yg paling aku inget, wuffchuuu sayangkuu 💕
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow">
          <img
            src="/images/7.jpeg"
            alt="foto5"
            className="rounded-xl w-full h-auto"
          />
          <p className="mt-3 text-pink-500">
            Nahh kalo yg ini photobox kedua kita, disini keliatan kalo kita udah tau mau pose yg kek gimana😆
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow">
          <img
            src="/images/13.jpeg"
            alt="foto6"
            className="rounded-xl w-full h-auto"
          />
          <p className="mt-3 text-pink-500">
            Nahh kalo yg ini photobox ketiga kita, dann seterusnyaa bakal lebii banyaaaa🤍
          </p>
        </div>

      </div>

      <a
        href="/letter"
        className="inline-block mt-10 bg-pink-400 text-white px-6 py-3 rounded-full shadow hover:scale-110 transition"
      >
        ada lagi nihhh, apa yaachh???? 
        Coba kamu pencet aku dehh💌
      </a>

    </main>
  );
}
