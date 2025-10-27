"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Heart, Star, MapPin, Calendar, User } from "lucide-react"

const courseData: Record<string, any> = {
  "1": {
    title: "제주도 힐링 여행",
    author: "여행러버",
    region: "제주도",
    category: "자연",
    days: 4,
    image: "/jeju-island-scenic-landscape.jpg",
    description: `제주도의 아름다운 자연을 만끽하는 3박 4일 힐링 여행 코스입니다. 
    
푸른 바다와 오름, 그리고 제주만의 독특한 문화를 경험할 수 있는 완벽한 일정으로 구성했습니다.

**1일차**: 제주공항 도착 → 협재해수욕장 → 한림공원 → 애월 카페거리
**2일차**: 성산일출봉 → 섭지코지 → 우도 → 성산 맛집
**3일차**: 한라산 등반 → 1100고지 → 천지연폭포 → 서귀포 올레시장
**4일차**: 카멜리아힐 → 제주공항

여유로운 일정으로 제주의 매력을 천천히 느껴보세요.`,
    hashtags: ["#제주도", "#힐링", "#자연", "#바다", "#오름"],
    rating: 4.8,
    reviews: 127,
  },
}

export default function CourseDetailPage() {
  const params = useParams()
  const id = params.id as string
  const course = courseData[id] || courseData["1"]

  const [liked, setLiked] = useState(false)
  const [review, setReview] = useState("")

  return (
    <div className="min-h-screen">
      <div className="w-full h-[400px] md:h-[500px] overflow-hidden">
        <img src={course.image || "/placeholder.svg"} alt={course.title} className="w-full h-full object-cover" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge variant="secondary" className="text-sm">
                {course.category}
              </Badge>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{course.region}</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>{course.days}일</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <User className="w-4 h-4" />
                <span>{course.author}</span>
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-balance">{course.title}</h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{course.rating}</span>
                <span className="text-muted-foreground text-sm">({course.reviews} 후기)</span>
              </div>
            </div>
          </div>

          <Card className="mb-8">
            <CardContent className="pt-6">
              <h2 className="text-xl font-bold mb-4">여행 소개</h2>
              <div className="prose prose-sm max-w-none whitespace-pre-line text-foreground/90 leading-relaxed">
                {course.description}
              </div>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardContent className="pt-6">
              <h2 className="text-xl font-bold mb-4">해시태그</h2>
              <div className="flex flex-wrap gap-2">
                {course.hashtags.map((tag: string) => (
                  <Badge key={tag} variant="outline" className="text-sm">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">이 코스가 마음에 드시나요?</h2>
                <Button
                  variant={liked ? "default" : "outline"}
                  size="lg"
                  onClick={() => setLiked(!liked)}
                  className="gap-2"
                >
                  <Heart className={`w-5 h-5 ${liked ? "fill-current" : ""}`} />
                  찜하기
                </Button>
              </div>

              <div>
                <h3 className="font-semibold mb-3">후기 작성</h3>
                <Textarea
                  placeholder="이 여행 코스에 대한 후기를 남겨주세요..."
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  className="mb-3 min-h-[120px]"
                />
                <Button
                  onClick={() => {
                    alert("후기가 등록되었습니다!")
                    setReview("")
                  }}
                >
                  후기 등록
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
