import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Github, MessageCircle, Sparkles } from 'lucide-react'
import './App.css'
import ChatBot from './components/ChatBot.jsx'

function App() {
  const [showChat, setShowChat] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const handleGitHubLogin = () => {
    // In production, this would redirect to GitHub OAuth
    // For now, we'll simulate authentication
    alert('GitHub OAuth would be configured here. You would need to:\n\n1. Create a GitHub OAuth App\n2. Set up the redirect URI\n3. Handle the OAuth callback\n\nFor demonstration, we\'ll show you as authenticated.')
    setIsAuthenticated(true)
  }

  return (
    <div className="min-h-screen dotted-bg flex flex-col">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-bold gradient-text">Evervolve AI</h1>
          </div>
          {!isAuthenticated && (
            <Button 
              onClick={handleGitHubLogin}
              className="bg-primary hover:bg-primary/90"
            >
              <Github className="w-4 h-4 mr-2" />
              Sign in with GitHub
            </Button>
          )}
          {isAuthenticated && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Authenticated</span>
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-12 flex flex-col items-center justify-center">
        <div className="max-w-4xl w-full space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold leading-tight">
              Apply to join the{' '}
              <span className="gradient-text">
                Wise Autonomous Organization
              </span>
              {' '}of Wise Autonomous Organizations
            </h2>
            <p className="text-xl text-muted-foreground mt-6">
              Accepting the first 20 coders and builders
            </p>
          </div>

          {/* Info Card */}
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                What is a Wise Autonomous Organization?
              </CardTitle>
              <CardDescription>
                A new institutional paradigm that places wisdom at the center of economic and social life
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-foreground/80">
                WAOs are designed to capture, measure, and move wisdom as a new kind of value commons. 
                They use multi-dimensional value accounting, mutual credit systems, reputation systems, 
                and transparent governance to create organizations that are more democratic, equitable, 
                and sustainable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => setShowChat(!showChat)}
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {showChat ? 'Hide' : 'Chat with'} WAO Guide
                </Button>
                {isAuthenticated && (
                  <Button 
                    variant="outline"
                    className="flex-1 border-primary/50 hover:bg-primary/10"
                  >
                    Submit Application
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Chat Interface */}
          {showChat && (
            <div className="animate-in slide-in-from-bottom duration-300">
              <ChatBot />
            </div>
          )}

          {/* Requirements */}
          {isAuthenticated && (
            <Card className="bg-card/50 backdrop-blur-sm border-secondary/20 animate-in fade-in duration-500">
              <CardHeader>
                <CardTitle className="text-secondary">Application Requirements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-foreground/80">
                <p>✓ GitHub account (authenticated)</p>
                <p>✓ Demonstrated coding or building experience</p>
                <p>✓ Commitment to collaborative development</p>
                <p>✓ Understanding of decentralized autonomous organizations</p>
                <p>✓ Willingness to contribute to collective wisdom</p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 backdrop-blur-sm py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 Evervolve AI - Building the future of autonomous organizations</p>
        </div>
      </footer>
    </div>
  )
}

export default App
