import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Brain, ChevronLeft, ChevronRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useApi } from "@/hooks/useApi";
import { QuizService } from "@/services/quizService";

// Quiz questions grouped by traits
const quizQuestions = [
  // Aptitude (3 questions)
  {
    id: 1,
    category: "Aptitude",
    question: "How comfortable are you with analyzing complex data and patterns?",
    options: [
      { text: "Very uncomfortable", value: 0 },
      { text: "Somewhat comfortable", value: 1 },
      { text: "Very comfortable", value: 2 }
    ]
  },
  {
    id: 2,
    category: "Aptitude",
    question: "How well do you handle technical problem-solving tasks?",
    options: [
      { text: "I struggle with them", value: 0 },
      { text: "I can manage with effort", value: 1 },
      { text: "I excel at them", value: 2 }
    ]
  },
  {
    id: 3,
    category: "Aptitude",
    question: "How confident are you in learning new technical skills?",
    options: [
      { text: "Not confident at all", value: 0 },
      { text: "Moderately confident", value: 1 },
      { text: "Very confident", value: 2 }
    ]
  },
  
  // Personality (3 questions)
  {
    id: 4,
    category: "Personality",
    question: "In group settings, do you prefer to lead or follow?",
    options: [
      { text: "I prefer to follow", value: 0 },
      { text: "I'm comfortable with either", value: 1 },
      { text: "I prefer to lead", value: 2 }
    ]
  },
  {
    id: 5,
    category: "Personality",
    question: "How do you handle stressful deadlines?",
    options: [
      { text: "I get overwhelmed easily", value: 0 },
      { text: "I manage but feel stressed", value: 1 },
      { text: "I thrive under pressure", value: 2 }
    ]
  },
  {
    id: 6,
    category: "Personality",
    question: "Do you prefer working alone or in teams?",
    options: [
      { text: "Strongly prefer working alone", value: 0 },
      { text: "I'm flexible with both", value: 1 },
      { text: "Strongly prefer working in teams", value: 2 }
    ]
  },

  // Interest (3 questions)
  {
    id: 7,
    category: "Interest",
    question: "Which type of work environment appeals to you most?",
    options: [
      { text: "Quiet, structured office", value: 0 },
      { text: "Mixed environments", value: 1 },
      { text: "Dynamic, collaborative spaces", value: 2 }
    ]
  },
  {
    id: 8,
    category: "Interest",
    question: "What motivates you most in your work?",
    options: [
      { text: "Job security and stability", value: 0 },
      { text: "Work-life balance", value: 1 },
      { text: "Innovation and challenges", value: 2 }
    ]
  },
  {
    id: 9,
    category: "Interest",
    question: "Which activities do you find most engaging?",
    options: [
      { text: "Routine, detailed tasks", value: 0 },
      { text: "Mixed routine and creative work", value: 1 },
      { text: "Creative and strategic thinking", value: 2 }
    ]
  },

  // Cognitive (3 questions)
  {
    id: 10,
    category: "Cognitive",
    question: "How do you approach complex problems?",
    options: [
      { text: "Break them into small steps", value: 0 },
      { text: "Use a mix of strategies", value: 1 },
      { text: "Think big picture first", value: 2 }
    ]
  },
  {
    id: 11,
    category: "Cognitive",
    question: "How comfortable are you with ambiguous situations?",
    options: [
      { text: "I need clear guidelines", value: 0 },
      { text: "I can adapt with some guidance", value: 1 },
      { text: "I thrive in uncertain situations", value: 2 }
    ]
  },
  {
    id: 12,
    category: "Cognitive",
    question: "How do you prefer to process information?",
    options: [
      { text: "Visual aids and diagrams", value: 0 },
      { text: "Mixed visual and verbal", value: 1 },
      { text: "Written and verbal communication", value: 2 }
    ]
  },

  // Decision-making (3 questions)
  {
    id: 13,
    category: "Decision-making",
    question: "When making important decisions, you:",
    options: [
      { text: "Research extensively before deciding", value: 0 },
      { text: "Balance research with intuition", value: 1 },
      { text: "Trust your gut instinct", value: 2 }
    ]
  },
  {
    id: 14,
    category: "Decision-making",
    question: "How do you handle uncertainty in decision-making?",
    options: [
      { text: "I avoid uncertain decisions", value: 0 },
      { text: "I proceed cautiously", value: 1 },
      { text: "I'm comfortable with calculated risks", value: 2 }
    ]
  },
  {
    id: 15,
    category: "Decision-making",
    question: "When faced with multiple options, you:",
    options: [
      { text: "Analyze all pros and cons thoroughly", value: 0 },
      { text: "Consider key factors quickly", value: 1 },
      { text: "Make decisions quickly based on experience", value: 2 }
    ]
  }
];

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(15).fill(-1));
  const navigate = useNavigate();
  const { toast } = useToast();
  const submitQuiz = useApi(QuizService.submitQuiz, {
    showSuccessToast: true,
    successMessage: "Quiz submitted successfully! Analyzing your career matches...",
  });

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
  const answeredQuestions = answers.filter(answer => answer !== -1).length;

  const handleAnswerChange = (value: string) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = parseInt(value);
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (answers[currentQuestion] === -1) {
      toast({
        title: "Please select an answer",
        description: "You must select an option before proceeding.",
        variant: "destructive",
      });
      return;
    }

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = async () => {
    if (answers.includes(-1)) {
      toast({
        title: "Incomplete quiz",
        description: "Please answer all questions before submitting.",
        variant: "destructive",
      });
      return;
    }

    // Convert answers array to object format expected by API
    const answersObject = answers.reduce((acc, answer, index) => {
      acc[index.toString()] = answer.toString();
      return acc;
    }, {} as Record<string, string>);

    // Store answers for Results page to process
    localStorage.setItem('quizAnswers', JSON.stringify(answersObject));
    navigate("/results");
  };

  const currentQuestionData = quizQuestions[currentQuestion];

  return (
    <div className="min-h-screen bg-muted/30 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Brain className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold">Career Assessment Quiz</h1>
          </div>
          <p className="text-muted-foreground">
            Answer 15 questions to discover your ideal career path
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 animate-slide-up">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Progress</span>
            <span className="text-sm text-muted-foreground">
              {answeredQuestions} of {quizQuestions.length} questions
            </span>
          </div>
          <Progress value={progress} className="h-3" />
        </div>

        {/* Question Card */}
        <Card className="card-elegant mb-8 animate-bounce-in">
          <CardHeader>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                {currentQuestionData.category}
              </span>
              <span className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {quizQuestions.length}
              </span>
            </div>
            <CardTitle className="text-xl mt-4">
              {currentQuestionData.question}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={answers[currentQuestion]?.toString() || ""}
              onValueChange={handleAnswerChange}
              className="space-y-4"
            >
              {currentQuestionData.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 rounded-lg border hover:bg-accent/50 transition-colors">
                  <RadioGroupItem value={option.value.toString()} id={`option-${index}`} />
                  <Label 
                    htmlFor={`option-${index}`} 
                    className="flex-1 cursor-pointer font-medium"
                  >
                    {option.text}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>

          {currentQuestion === quizQuestions.length - 1 ? (
            <Button
              variant="gradient"
              onClick={handleSubmit}
              disabled={submitQuiz.loading}
              className="flex items-center gap-2"
              size="lg"
            >
              {submitQuiz.loading ? "Analyzing..." : "Complete Quiz"}
            </Button>
          ) : (
            <Button
              variant="gradient"
              onClick={handleNext}
              className="flex items-center gap-2"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;