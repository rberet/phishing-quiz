'use client';

import { useState, useEffect } from 'react';
import { supabase, QuizQuestion } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Shield, Plus, Edit, Trash2, Save, X } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

export default function AdminPage() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingQuestion, setEditingQuestion] = useState<QuizQuestion | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [formData, setFormData] = useState({
    question_text: '',
    example_content: '',
    option1: '',
    option2: '',
    option3: '',
    option4: '',
    correct_answer: 0,
    explanation: '',
    difficulty: 'medium' as 'easy' | 'medium' | 'hard',
    category: 'email' as 'email' | 'url' | 'message' | 'social' | 'phone',
    order_number: 1
  });

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    const { data, error } = await supabase
      .from('quiz_questions')
      .select('*')
      .order('order_number');

    if (error) {
      toast.error('Failed to load questions');
      console.error('Error loading questions:', error);
    } else if (data) {
      setQuestions(data);
    }
    setLoading(false);
  };

  const resetForm = () => {
    setFormData({
      question_text: '',
      example_content: '',
      option1: '',
      option2: '',
      option3: '',
      option4: '',
      correct_answer: 0,
      explanation: '',
      difficulty: 'medium',
      category: 'email',
      order_number: questions.length + 1
    });
    setEditingQuestion(null);
  };

  const handleEdit = (question: QuizQuestion) => {
    const options = question.options as unknown as string[];
    setFormData({
      question_text: question.question_text,
      example_content: question.example_content,
      option1: options[0] || '',
      option2: options[1] || '',
      option3: options[2] || '',
      option4: options[3] || '',
      correct_answer: question.correct_answer,
      explanation: question.explanation,
      difficulty: question.difficulty,
      category: question.category,
      order_number: question.order_number
    });
    setEditingQuestion(question);
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this question?')) return;

    const { error } = await supabase
      .from('quiz_questions')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error('Failed to delete question');
      console.error('Error deleting question:', error);
    } else {
      toast.success('Question deleted successfully');
      loadQuestions();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const options = [formData.option1, formData.option2, formData.option3, formData.option4].filter(o => o.trim());

    if (options.length < 2) {
      toast.error('Please provide at least 2 options');
      return;
    }

    const questionData = {
      question_text: formData.question_text,
      example_content: formData.example_content,
      options: JSON.stringify(options),
      correct_answer: formData.correct_answer,
      explanation: formData.explanation,
      difficulty: formData.difficulty,
      category: formData.category,
      order_number: formData.order_number,
      updated_at: new Date().toISOString()
    };

    if (editingQuestion) {
      const { error } = await supabase
        .from('quiz_questions')
        .update(questionData)
        .eq('id', editingQuestion.id);

      if (error) {
        toast.error('Failed to update question');
        console.error('Error updating question:', error);
      } else {
        toast.success('Question updated successfully');
        setIsDialogOpen(false);
        resetForm();
        loadQuestions();
      }
    } else {
      const { error } = await supabase
        .from('quiz_questions')
        .insert(questionData);

      if (error) {
        toast.error('Failed to create question');
        console.error('Error creating question:', error);
      } else {
        toast.success('Question created successfully');
        setIsDialogOpen(false);
        resetForm();
        loadQuestions();
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-8 h-8 text-blue-600" />
              <h1 className="text-4xl font-bold text-slate-900">Admin Panel</h1>
            </div>
            <p className="text-slate-600">Manage quiz questions and content</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>

        <Card className="shadow-xl mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Quiz Questions</CardTitle>
                <CardDescription>Total questions: {questions.length}</CardDescription>
              </div>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button onClick={resetForm}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Question
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>
                      {editingQuestion ? 'Edit Question' : 'Add New Question'}
                    </DialogTitle>
                    <DialogDescription>
                      {editingQuestion ? 'Update the question details below' : 'Create a new quiz question'}
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="question_text">Question Text</Label>
                      <Input
                        id="question_text"
                        value={formData.question_text}
                        onChange={(e) => setFormData({ ...formData, question_text: e.target.value })}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="example_content">Example Content</Label>
                      <Textarea
                        id="example_content"
                        value={formData.example_content}
                        onChange={(e) => setFormData({ ...formData, example_content: e.target.value })}
                        rows={6}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="option1">Option 1</Label>
                        <Input
                          id="option1"
                          value={formData.option1}
                          onChange={(e) => setFormData({ ...formData, option1: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="option2">Option 2</Label>
                        <Input
                          id="option2"
                          value={formData.option2}
                          onChange={(e) => setFormData({ ...formData, option2: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="option3">Option 3</Label>
                        <Input
                          id="option3"
                          value={formData.option3}
                          onChange={(e) => setFormData({ ...formData, option3: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="option4">Option 4</Label>
                        <Input
                          id="option4"
                          value={formData.option4}
                          onChange={(e) => setFormData({ ...formData, option4: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="correct_answer">Correct Answer (0-3)</Label>
                      <Input
                        id="correct_answer"
                        type="number"
                        min="0"
                        max="3"
                        value={formData.correct_answer}
                        onChange={(e) => setFormData({ ...formData, correct_answer: parseInt(e.target.value) })}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="explanation">Explanation</Label>
                      <Textarea
                        id="explanation"
                        value={formData.explanation}
                        onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
                        rows={4}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="difficulty">Difficulty</Label>
                        <Select value={formData.difficulty} onValueChange={(value: any) => setFormData({ ...formData, difficulty: value })}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="easy">Easy</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="hard">Hard</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="category">Category</Label>
                        <Select value={formData.category} onValueChange={(value: any) => setFormData({ ...formData, category: value })}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="email">Email</SelectItem>
                            <SelectItem value="url">URL</SelectItem>
                            <SelectItem value="message">Message</SelectItem>
                            <SelectItem value="social">Social</SelectItem>
                            <SelectItem value="phone">Phone</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="order_number">Order Number</Label>
                        <Input
                          id="order_number"
                          type="number"
                          min="1"
                          value={formData.order_number}
                          onChange={(e) => setFormData({ ...formData, order_number: parseInt(e.target.value) })}
                          required
                        />
                      </div>
                    </div>

                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </Button>
                      <Button type="submit">
                        <Save className="w-4 h-4 mr-2" />
                        {editingQuestion ? 'Update' : 'Create'}
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8 text-slate-600">Loading questions...</div>
            ) : questions.length === 0 ? (
              <div className="text-center py-8 text-slate-600">No questions yet. Add your first question!</div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">#</TableHead>
                      <TableHead>Question</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Difficulty</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {questions.map((question) => (
                      <TableRow key={question.id}>
                        <TableCell className="font-medium">{question.order_number}</TableCell>
                        <TableCell className="max-w-md truncate">{question.question_text}</TableCell>
                        <TableCell>
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                            {question.category}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            question.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                            question.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {question.difficulty}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="outline" size="sm" onClick={() => handleEdit(question)}>
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="destructive" size="sm" onClick={() => handleDelete(question.id)}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
