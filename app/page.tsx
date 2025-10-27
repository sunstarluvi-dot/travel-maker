import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar } from "lucide-react"

const courses = [
  {
    id: 1,
    title: "제주도 힐링 여행",
    region: "제주도",
    category: "자연",
    description: "푸른 바다와 오름을 따라 떠나는 3박 4일 힐링 여행",
    image: "/jeju-sunset.png",
    days: 4,
  },
  {
    id: 2,
    title: "서울 맛집 투어",
    region: "서울",
    category: "맛집",
    description: "서울의 숨은 맛집을 찾아 떠나는 미식 여행",
    image: "/korean-food-street-seoul.jpg",
    days: 2,
  },
  {
    id: 3,
    title: "부산 해안 드라이브",
    region: "부산",
    category: "도시",
    description: "해운대부터 광안리까지 부산의 아름다운 해안선",
    image: "/busan-haeundae-beach.png",
    days: 3,
  },
  {
    id: 4,
    title: "경주 역사 탐방",
    region: "경주",
    category: "문화",
    description: "천년 고도 경주의 역사와 문화를 체험하는 여행",
    image: "/gyeongju-bulguksa-temple.jpg",
    days: 2,
  },
  {
    id: 5,
    title: "강릉 카페 투어",
    region: "강릉",
    category: "도시",
    description: "바다가 보이는 감성 카페들을 찾아서",
    image: "/gangneung-ocean-view-cafe.jpg",
    days: 2,
  },
  {
    id: 6,
    title: "설악산 등산 코스",
    region: "속초",
    category: "자연",
    description: "설악산의 웅장한 자연을 만끽하는 등산 여행",
    image: "/seoraksan-mountain-autumn.jpg",
    days: 3,
  },
  {
    id: 7,
    title: "전주 한옥마을",
    region: "전주",
    category: "문화",
    description: "전통과 현대가 공존하는 전주 한옥마을 탐방",
    image: "/jeonju-hanok-village.jpg",
    days: 2,
  },
  {
    id: 8,
    title: "여수 밤바다",
    region: "여수",
    category: "도시",
    description: "낭만적인 여수 밤바다와 해상케이블카",
    image: "/yeosu-night-ocean-view.jpg",
    days: 2,
  },
]

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">당신도 여행사가 될 수 있다.</h1>
        <p className="text-lg text-muted-foreground">특별한 여행 코스를 공유하고 발견하세요</p>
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
