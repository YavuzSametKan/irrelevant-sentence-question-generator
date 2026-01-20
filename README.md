 # YDS/YÖKDİL Irrelevant Sentence Question Generator

Bu proje, YDS (Yabancı Dil Bilgisi Seviye Tespit Sınavı) ve YÖKDİL (Yükseköğretim Kurumları Yabancı Dil Sınavı) sınavlarına hazırlanan adaylar için geliştirilmiş bir "Cümle Çıkarma" (Irrelevant Sentence) soru üreteci ve çözüm platformudur.

## Proje Hakkında

Akademik İngilizce sınavlarında sıkça karşılaşılan "anlam bütünlüğünü bozan cümle" sorularını yapay zeka teknolojisi kullanarak otomatik olarak üreten bu uygulama, ÖSYM sınav formatına uygun bir arayüz sunmaktadır.

### Temel Özellikler

- Yapay zeka destekli soru üretimi (Google Gemini API)
- ÖSYM sınav kağıdı formatında iki sütunlu görünüm
- 1-10 arası özelleştirilebilir soru sayısı
- Anlık değerlendirme ve açıklama sistemi
- Soru kaydetme ve tekrar çalışma imkanı
- PostgreSQL veritabanı entegrasyonu

## Ekran Görüntüleri

### Ana Sayfa

Kullanıcıların sınava başlamadan önce karşılaştığı giriş ekranı.

![Ana Sayfa](docs/images/home_page.png)

### Soru Sayısı Seçimi

Kullanıcılar 1 ile 10 arasında soru sayısı belirleyebilmektedir.

![Soru Sayısı Seçimi](docs/images/question_count_modal.jpg)

### Sınav Ekranı

ÖSYM sınav kağıdı formatını yansıtan iki sütunlu düzen.

![Sınav Ekranı](docs/images/exam_page.png)

### Sınav Sonuç Ekranı

Sınav Sonuçlarının göründüğü, verilen cevaplara göre açıklamaların yapıldığı ekran.

![Sınav Ekranı](docs/images/result_page.png)

### Kaydedilen Sorular Ekranı

Kaydedip sonradan tekrar göz gezdirmek istediğiniz soruların bulunduğu sayfa.

![Sınav Ekranı](docs/images/saved_questions.png)

## Teknoloji Yığını

| Kategori | Teknoloji |
|----------|-----------|
| Framework | Next.js 16 (App Router) |
| Dil | TypeScript |
| Stil | Tailwind CSS |
| Veritabanı | PostgreSQL |
| ORM | Prisma |
| Yapay Zeka | Google Generative AI (Gemini) |
| Simgeler | Lucide React |

## Kurulum

### Gereksinimler

- Node.js 20.19+ veya 22.12+
- PostgreSQL veritabanı
- Google Gemini API anahtarı

### Adımlar

1. Depoyu klonlayın:

```bash
git clone https://github.com/username/irrelevant-sentence-question-generator.git
cd irrelevant-sentence-question-generator
```

2. Bağımlılıkları yükleyin:

```bash
npm install
```

3. Ortam değişkenlerini yapılandırın:

```bash
cp env.template .env
```

`.env` dosyasını düzenleyerek aşağıdaki değerleri girin:

```
DATABASE_URL="postgresql://kullanici:sifre@localhost:5432/veritabani_adi"
GEMINI_API_KEY="gemini-api-anahtariniz"
```

4. Veritabanı şemasını oluşturun:

```bash
npx prisma migrate dev --name init
```

5. Geliştirme sunucusunu başlatın:

```bash
npm run dev
```

Uygulama `http://localhost:3000` adresinde çalışmaya başlayacaktır.

## Proje Yapısı

```
irrelevant-sentence-question-generator/
├── app/
│   ├── actions.ts          # Sunucu aksiyonları (Gemini API, DB işlemleri)
│   ├── globals.css         # Genel stil tanımları
│   ├── layout.tsx          # Kök düzen bileşeni
│   ├── page.tsx            # Ana sayfa
│   └── saved/
│       └── page.tsx        # Kayıtlı sorular sayfası
├── components/
│   ├── LoadingSpinner.tsx  # Yükleme göstergesi
│   ├── QuestionCard.tsx    # Tekil soru kartı bileşeni
│   └── QuizContainer.tsx   # Sınav konteyner bileşeni
├── lib/
│   ├── db.ts               # Prisma istemci yapılandırması
│   └── gemini.ts           # Gemini API istemci yapılandırması
├── prisma/
│   └── schema.prisma       # Veritabanı şeması
└── docs/
    └── images/             # Dokümantasyon görselleri
```

## Veritabanı Şeması

```prisma
model SavedQuestion {
  id            String   @id @default(uuid())
  sentences     String[]
  correctAnswer Int
  explanation   String
  createdAt     DateTime @default(now())
}
```

## Kullanım

1. Ana sayfada "Sinava Basla" butonuna tıklayın.
2. Açılan pencereden üretilmesini istediğiniz soru sayısını (1-10) seçin.
3. Sorular yüklendikten sonra her soru için uygun cevabı işaretleyin.
4. Tüm soruları cevapladıktan sonra "Sinavi Bitir" butonuna tıklayın.
5. Sonuç ekranında doğru ve yanlış cevaplarınızı inceleyin.
6. Tekrar çalışmak istediğiniz soruları "Kaydet" butonu ile saklayın.

## API Referansı

### generateQuestions(count: number)

Belirtilen sayıda soru üretir.

**Parametreler:**
- `count` (number): Üretilecek soru sayısı (1-10 arası)

**Dönüş Değeri:**
- `success` (boolean): İşlem başarı durumu
- `questions` (Question[]): Üretilen sorular dizisi
- `error` (string): Hata mesajı (varsa)

### saveQuestion(question: Question)

Bir soruyu veritabanına kaydeder.

### getSavedQuestions()

Kaydedilmiş tüm soruları getirir.

### deleteQuestion(id: string)

Belirtilen soruyu veritabanından siler.

## Lisans

Bu proje MIT lisansı altında sunulmaktadır.

## Katkıda Bulunma

Katkılarınızı memnuniyetle karşılıyoruz. Lütfen bir pull request göndermeden önce bir issue açarak değişikliklerinizi tartışın.
