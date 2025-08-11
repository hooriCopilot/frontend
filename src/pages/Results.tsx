import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, ExternalLink, RotateCcw, Trophy, BookOpen, Target } from "lucide-react";
import { QuizService } from "@/services/quizService";
import { CareerResult } from "@/types/api";
import { useToast } from "@/hooks/use-toast";

const Results = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [results, setResults] = useState<CareerResult[]>([]);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    // Check if user has completed the quiz
    const answersStr = localStorage.getItem("quizAnswers");
    if (!answersStr) {
      navigate("/quiz");
      return;
    }

    // Submit quiz answers to get real results
    const loadResults = async () => {
      try {
        const answers = JSON.parse(answersStr);
        const careerResults = await QuizService.submitQuiz(answers);
        setResults(careerResults);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load your results. Please try again.",
          variant: "destructive",
        });
        console.error("Error loading results:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadResults();
  }, [navigate, toast]);

  const handleRetakeQuiz = () => {
    localStorage.removeItem("quizAnswers");
    navigate("/quiz");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center animate-bounce-in">
          <Brain className="h-16 w-16 text-white mx-auto mb-4 animate-pulse" />
          <h2 className="text-2xl font-bold text-white mb-2">Analyzing Your Results</h2>
          <p className="text-white/80">Our AI is finding your perfect career match...</p>
        </div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center">
          <Brain className="h-16 w-16 text-white mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">No Results Found</h2>
          <p className="text-white/80 mb-4">Unable to generate career recommendations.</p>
          <Button variant="outline" onClick={handleRetakeQuiz}>
            Retake Quiz
          </Button>
        </div>
      </div>
    );
  }

  const topCareer = results[0];

  return (
    <div className="min-h-screen bg-muted/30 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Brain className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold">Your Career Analysis</h1>
          </div>
          <p className="text-muted-foreground">
            Based on your responses, we've identified your ideal career paths
          </p>
        </div>

        {/* Top Match */}
        <Card className="card-elegant mb-8 overflow-hidden animate-slide-up">
          <div className="gradient-bg p-6 text-white">
            <div className="flex items-center gap-3 mb-4">
              <Trophy className="h-8 w-8" />
              <div>
                <h2 className="text-2xl font-bold">Your Top Career Match</h2>
                <p className="opacity-90">Congratulations! We found your perfect fit.</p>
              </div>
            </div>
          </div>
          
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-3xl font-bold text-primary mb-2">{topCareer.title}</h3>
                <p className="text-muted-foreground text-lg mb-4">{topCareer.description}</p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold text-accent mb-1">{topCareer.match}%</div>
                <div className="text-sm text-muted-foreground">Match Score</div>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Target className="h-4 w-4" />
                Key Skills to Develop
              </h4>
              <div className="flex flex-wrap gap-2">
                {topCareer.skills.map((skill, index) => (
                  <Badge key={index} variant="secondary" className="px-3 py-1">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Recommended Learning Resources
              </h4>
              <div className="grid gap-3">
                {topCareer.resources.map((resource, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">{resource.title}</span>
                    <Link 
                      to={resource.url} 
                      className="text-primary hover:text-primary/80 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Alternative Careers */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Other Great Matches</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {results.slice(1).map((career, index) => (
              <Card key={index} className="card-elegant animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-xl">{career.title}</CardTitle>
                    <Badge variant="outline" className="text-primary border-primary">
                      {career.match}% match
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{career.description}</p>
                  
                  <div className="mb-4">
                    <h5 className="font-medium mb-2">Key Skills:</h5>
                    <div className="flex flex-wrap gap-1">
                      {career.skills.slice(0, 3).map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="font-medium mb-2">Learning Resources:</h5>
                    <div className="space-y-2">
                      {career.resources.slice(0, 2).map((resource, resourceIndex) => (
                        <div key={resourceIndex} className="flex items-center justify-between text-sm">
                          <span className="truncate">{resource.title}</span>
                          <Link 
                            to={resource.url} 
                            className="text-primary hover:text-primary/80 transition-colors ml-2"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="h-3 w-3" />
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="text-center space-y-4">
          <Button
            variant="gradient"
            size="lg"
            onClick={handleRetakeQuiz}
            className="flex items-center gap-2"
          >
            <RotateCcw className="h-4 w-4" />
            Retake Assessment
          </Button>
          <p className="text-sm text-muted-foreground">
            Want different results? Retake the quiz with updated answers.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Results;