"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload } from "lucide-react"

export default function UploadPage() {
  const [formData, setFormData] = useState({
    title: "",
    region: "",
    category: "",
    days: "",
    description: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("등록 완료!")
    setFormData({
      title: "",
      region: "",
      category: "",
      days: "",
      description: "",
    })
  }

  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">여행 코스 등록</h1>
          <p className="text-muted-foreground">당신만의 특별한 여행 코스를 공유해주세요</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>코스 정보</CardTitle>
            <CardDescription>여행 코스의 상세 정보를 입력해주세요</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">제목</Label>
                <Input
                  id="title"
                  placeholder="예: 제주도 힐링 여행"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="region">지역</Label>
                  <Input
                    id="region"
                    placeholder="예: 제주도"
                    value={formData.region}
                    onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">카테고리</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                    required
                  >
                    <SelectTrigger id="category">
                      <SelectValue placeholder="선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="도시">도시</SelectItem>
                      <SelectItem value="자연">자연</SelectItem>
                      <SelectItem value="맛집">맛집</SelectItem>
                      <SelectItem value="문화">문화</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="days">일정 (일)</Label>
                <Input
                  id="days"
                  type="number"
                  min="1"
                  placeholder="예: 3"
                  value={formData.days}
                  onChange={(e) => setFormData({ ...formData, days: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">상세 설명</Label>
                <Textarea
                  id="description"
                  placeholder="여행 코스에 대한 상세한 설명을 입력해주세요..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="min-h-[200px]"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">이미지 업로드</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground mb-1">클릭하여 이미지를 업로드하세요</p>
                  <p className="text-xs text-muted-foreground">PNG, JPG (최대 10MB)</p>
                  <input id="image" type="file" accept="image/*" className="hidden" />
                </div>
              </div>

              <Button type="submit" size="lg" className="w-full">
                등록하기
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
