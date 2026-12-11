import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { ScrollArea } from '@/components/ui/scroll-area.jsx'
import { Send, Bot, User } from 'lucide-react'

const ChatBot = () => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Welcome! I\'m your guide to understanding Wise Autonomous Organizations. I\'ve been trained on the WAO manuscript by Greg Kerr. Ask me anything about WAOs, their architecture, governance, or how they differ from traditional organizations.'
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      // This is where we'll integrate with Manus AI API
      // For now, we'll provide contextual responses based on the WAO manuscript
      const response = await getWAOResponse(input)
      setMessages(prev => [...prev, { role: 'assistant', content: response }])
    } catch (error) {
      console.error("ChatBot response failed", error)
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'I apologize, but I encountered an error. Please try again or rephrase your question.' 
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const getWAOResponse = async (query) => {
    // This function will be connected to Manus AI API with the WAO manuscript as context
    // For demonstration, we'll provide some pre-programmed responses based on the manuscript
    
    const lowerQuery = query.toLowerCase()
    
    if (lowerQuery.includes('what is') && lowerQuery.includes('wao')) {
      return 'A Wise Autonomous Organization (WAO) is a new institutional paradigm that places wisdom at the center of economic and social life. WAOs are designed to capture, measure, and move wisdom as a new kind of value commons. They represent a practical alternative to the limitations of markets, states, and charity, creating organizations that are more democratic, equitable, and sustainable.'
    }
    
    if (lowerQuery.includes('architecture') || lowerQuery.includes('how') && lowerQuery.includes('work')) {
      return 'WAOs use a multi-dimensional system of value accounting that recognizes and rewards diverse contributions including capital, labor, knowledge creation, trust building, community fostering, and sound judgment. Key components include:\n\n• Mutual Credit Systems: Internal currencies for exchanging goods and services without money\n• Reputation Systems: Measuring contributions based on trust and respect rather than power\n• Transparent Governance: Using blockchain for auditable records of decisions and transactions\n\nThese create a feedback loop that allows WAOs to learn and evolve over time.'
    }
    
    if (lowerQuery.includes('ai') || lowerQuery.includes('artificial intelligence') || lowerQuery.includes('computation')) {
      return 'WAOs recognize that true wisdom in the digital age requires decentralized ownership of computation. When individuals and communities own their computational resources, they retain sovereignty over their data and decision-making. This creates "digital AI wisdom" where AI systems serve human flourishing rather than extractive profit. The architecture requires: distributed computational ownership, transparent algorithmic governance, and human-AI collaboration frameworks.'
    }
    
    if (lowerQuery.includes('join') || lowerQuery.includes('apply') || lowerQuery.includes('participate')) {
      return 'We\'re accepting the first 20 coders and builders to join this pioneering WAO. Ideal candidates have demonstrated coding or building experience, understand decentralized autonomous organizations, and are committed to collaborative development and contributing to collective wisdom. Sign in with GitHub to begin your application process.'
    }
    
    if (lowerQuery.includes('wisdom') || lowerQuery.includes('currency')) {
      return 'In WAOs, wisdom is not merely an abstract ideal but a practical, measurable capacity for sound judgment, deep understanding, and effective decision-making in complex situations. It\'s the ability to discern long-term consequences, balance competing interests, and navigate uncertainty with foresight and integrity. WAOs make wisdom visible and valuable through their multi-dimensional value accounting systems.'
    }
    
    if (lowerQuery.includes('different') || lowerQuery.includes('traditional') || lowerQuery.includes('compare')) {
      return 'Unlike traditional organizations built on scarcity, competition, and short-term optimization, WAOs excel at recognizing intangible yet essential contributions like wisdom, trust, and community. Traditional systems measure what\'s easily quantifiable (money, resources, labor) but are blind to wisdom. WAOs create powerful incentives for individuals to act in ways that benefit the collective whole through their reputation and mutual credit systems.'
    }
    
    // Default response for other queries
    return 'That\'s an interesting question about WAOs. The manuscript covers many aspects of Wise Autonomous Organizations including their institutional architecture, value accounting systems, governance structures, and the role of AI and decentralized computation. Could you be more specific about what aspect you\'d like to explore? You might ask about the architecture, how they differ from traditional organizations, the role of AI, or how to participate.'
  }

  return (
    <Card className="bg-card/80 backdrop-blur-sm border-primary/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-primary" />
          WAO Guide - Trained on the Manuscript
        </CardTitle>
        <CardDescription>
          Ask me anything about Wise Autonomous Organizations
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <ScrollArea className="h-[400px] pr-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {message.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-primary" />
                    </div>
                  )}
                  <div
                    className={`rounded-lg px-4 py-2 max-w-[80%] ${
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>
                  {message.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-secondary" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-primary animate-pulse" />
                  </div>
                  <div className="rounded-lg px-4 py-2 bg-muted">
                    <p className="text-sm text-muted-foreground">Thinking...</p>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about WAOs, governance, AI integration..."
              className="flex-1 bg-background/50"
              disabled={isLoading}
            />
            <Button 
              onClick={handleSend} 
              disabled={isLoading || !input.trim()}
              className="bg-primary hover:bg-primary/90"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default ChatBot
