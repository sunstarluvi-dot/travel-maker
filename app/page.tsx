import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar } from "lucide-react"

const courses = [
  {
    id: 1,
    title: "순천 골목 속 감성 산책 하루",
    region: "순천",
    category: "로컬",
    description: "현지인만 아는 순천 구도심 골목길과 전통시장을 따라 걷는 하루",
    image: "/suncheon-old-town-alley-with-traditional-market.jpg",
    days: 1,
  },
  {
    id: 2,
    title: "강릉 로컬 로스터리 카페 투어",
    region: "강릉",
    category: "카페",
    description: "관광지를 벗어나 현지인이 사랑하는 작은 로스터리 카페 탐방",
    image: "/gangneung-local-coffee-roastery-with-beans.jpg",
    days: 1,
  },
  {
    id: 3,
    title: "경주 구도심 골목 맛집 탐방",
    region: "경주",
    category: "맛집",
    description: "황리단길 너머, 경주 사람들이 진짜 가는 골목 맛집 투어",
    image: "/gyeongju-old-downtown-alley-restaurant.jpg",
    days: 1,
  },
  {
    id: 4,
    title: "여수 작은 섬마을 하루 여행",
    region: "여수",
    category: "로컬",
    description: "관광객 없는 조용한 섬마을에서 느리게 보내는 하루",
    image: "/yeosu-small-island-village-with-fishing-boats.jpg",
    days: 1,
  },
  {
    id: 5,
    title: "전주 구도심 로컬 맛집 탐방 1일 코스",
    region: "전주",
    category: "맛집",
    description: "한옥마을 대신 전주 사람들이 진짜 가는 구도심 맛집 투어",
    image: "/jeonju-old-downtown-local-restaurant-street.jpg",
    days: 1,
  },
  {
    id: 6,
    title: "통영 골목 시장과 감성 카페",
    region: "통영",
    category: "로컬",
    description: "중앙시장 골목 깊숙이, 현지인 단골 해산물집과 숨은 카페",
    image: "/tongyeong-alley-market-with-seafood-stalls.jpg",
    days: 1,
  },
  {
    id: 7,
    title: "포항 구룡포 어촌마을 산책",
    region: "포항",
    category: "로컬",
    description: "일본인 가옥거리를 벗어나 진짜 어촌 사람들의 일상 속으로",
    image: "/pohang-guryongpo-fishing-village-with-boats.jpg",
    days: 1,
  },
  {
    id: 8,
    title: "진주 남강변 로컬 카페 투어",
    region: "진주",
    category: "카페",
    description: "진주성 대신 남강변 작은 카페들에서 여유롭게 보내는 오후",
    image: "/jinju-namgang-riverside-small-cafe.jpg",
    days: 1,
  },
  {
    id: 9,
    title: "보성 작은 다원과 마을 산책",
    region: "보성",
    category: "로컬",
    description: "대한다원 대신 현지인이 운영하는 작은 차밭과 시골 마을",
    image: "/boseong-small-tea-farm-with-village.jpg",
    days: 1,
  },
  {
    id: 10,
    title: "울산 공업도시 감성 카페 투어",
    region: "울산",
    category: "카페",
    description: "공장지대 사이 숨어있는 감성 카페와 로컬 베이커리 탐방",
    image: "/ulsan-industrial-area-hidden-cafe.jpg",
    days: 1,
  },
  {
    id: 11,
    title: "목포 원도심 골목 여행",
    region: "목포",
    category: "로컬",
    description: "목포역 앞 구도심 골목길과 현지인 단골 해산물 맛집",
    image: "/mokpo-old-downtown-alley-with-seafood-restaurant.jpg",
    days: 1,
  },
  {
    id: 12,
    title: "부여 시골 마을과 작은 사찰",
    region: "부여",
    category: "로컬",
    description: "관광지 대신 조용한 시골 마을과 현지인만 아는 작은 절",
    image: "/buyeo-rural-village-with-small-temple.jpg",
    days: 1,
  },
  {
    id: 13,
    title: "당진 해안마을 일몰 투어",
    region: "당진",
    category: "자연",
    description: "서해 작은 포구마을에서 만나는 고요한 일몰과 어촌 풍경",
    image: "/dangjin-coastal-village-sunset-with-fishing-port.jpg",
    days: 1,
  },
  {
    id: 14,
    title: "사천 어촌마을 해산물 투어",
    region: "사천",
    category: "맛집",
    description: "관광객 없는 작은 포구에서 맛보는 싱싱한 해산물과 어촌 풍경",
    image: "/sacheon-fishing-village-with-fresh-seafood.jpg",
    days: 1,
  },
]

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">당신도 여행사가 될 수 있다.</h1>
        <p className="text-lg text-muted-foreground">현지인만 아는 특별한 여행 코스를 공유하고 발견하세요</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {courses.map((course) => (
          <Link key={course.id} href={`/course/${course.id}`}>
            <Card className="overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:scale-[1.02] cursor-pointer">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary" className="text-xs">
                    {course.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    <span>{course.days}일</span>
                  </div>
                </div>
                <CardTitle className="text-lg leading-tight">{course.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                  <MapPin className="w-4 h-4" />
                  <span>{course.region}</span>
                </div>
                <CardDescription className="line-clamp-2">{course.description}</CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="text-center">
        <Link href="/upload">
          <Button size="lg" className="text-base px-8">
            여행 코스 등록하기
          </Button>
        </Link>
      </div>
    </div>
  )
}
