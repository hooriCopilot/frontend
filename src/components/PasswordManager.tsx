import React, { useState, useEffect } from 'react';
import { usePasswords } from '@/hooks/useApi';
import { PasswordEntry } from '@/types/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Plus, Edit, Trash2, Eye, EyeOff, Search } from 'lucide-react';

export function PasswordManager() {
  const [passwords, setPasswords] = useState<PasswordEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingPassword, setEditingPassword] = useState<PasswordEntry | null>(null);

  const { getPasswords, createPassword, updatePassword, deletePassword } = usePasswords();

  // Load passwords on component mount
  useEffect(() => {
    loadPasswords();
  }, []);

  const loadPasswords = async () => {
    const result = await getPasswords.execute();
    if (result) {
      setPasswords(result);
    }
  };

  const filteredPasswords = passwords.filter(password =>
    password.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    password.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    password.url?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const togglePasswordVisibility = (id: string) => {
    setShowPasswords(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleCreate = async (data: any) => {
    const result = await createPassword.execute(data);
    if (result) {
      setPasswords(prev => [...prev, result]);
      setIsCreateDialogOpen(false);
    }
  };

  const handleUpdate = async (id: string, data: any) => {
    const result = await updatePassword.execute(id, data);
    if (result) {
      setPasswords(prev => prev.map(p => p.id === id ? result : p));
      setEditingPassword(null);
    }
  };

  const handleDelete = async (id: string) => {
    const success = await deletePassword.execute(id);
    if (success) {
      setPasswords(prev => prev.filter(p => p.id !== id));
    }
  };

  if (getPasswords.loading && passwords.length === 0) {
    return <PasswordManagerSkeleton />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Password Manager</h1>
          <p className="text-muted-foreground">Securely manage your passwords</p>
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="btn-gradient">
              <Plus className="h-4 w-4 mr-2" />
              Add Password
            </Button>
          </DialogTrigger>
          <DialogContent>
            <PasswordForm 
              onSubmit={handleCreate}
              loading={createPassword.loading}
              title="Add New Password"
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search passwords..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Password List */}
      <div className="grid gap-4">
        {filteredPasswords.map((password) => (
          <Card key={password.id} className="card-elegant">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{password.title}</CardTitle>
                  {password.url && (
                    <CardDescription>
                      <a href={password.url} target="_blank" rel="noopener noreferrer" 
                         className="text-primary hover:underline">
                        {password.url}
                      </a>
                    </CardDescription>
                  )}
                </div>
                <div className="flex space-x-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <PasswordForm 
                        password={password}
                        onSubmit={(data) => handleUpdate(password.id, data)}
                        loading={updatePassword.loading}
                        title="Edit Password"
                      />
                    </DialogContent>
                  </Dialog>
                  
                  <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={() => handleDelete(password.id)}
                    disabled={deletePassword.loading}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {password.username && (
                <div>
                  <Label className="text-sm font-medium">Username</Label>
                  <p className="text-sm text-muted-foreground">{password.username}</p>
                </div>
              )}
              
              <div>
                <Label className="text-sm font-medium">Password</Label>
                <div className="flex items-center space-x-2">
                  <Input
                    type={showPasswords[password.id] ? "text" : "password"}
                    value={password.password}
                    readOnly
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => togglePasswordVisibility(password.id)}
                  >
                    {showPasswords[password.id] ? 
                      <EyeOff className="h-4 w-4" /> : 
                      <Eye className="h-4 w-4" />
                    }
                  </Button>
                </div>
              </div>
              
              {password.notes && (
                <div>
                  <Label className="text-sm font-medium">Notes</Label>
                  <p className="text-sm text-muted-foreground">{password.notes}</p>
                </div>
              )}
              
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Created: {new Date(password.createdAt).toLocaleDateString()}</span>
                <span>Updated: {new Date(password.updatedAt).toLocaleDateString()}</span>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {filteredPasswords.length === 0 && (
          <Card className="text-center py-8">
            <CardContent>
              <p className="text-muted-foreground">
                {searchQuery ? 'No passwords found matching your search.' : 'No passwords saved yet.'}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

// Password Form Component
interface PasswordFormProps {
  password?: PasswordEntry;
  onSubmit: (data: any) => void;
  loading: boolean;
  title: string;
}

function PasswordForm({ password, onSubmit, loading, title }: PasswordFormProps) {
  const [formData, setFormData] = useState({
    title: password?.title || '',
    username: password?.username || '',
    password: password?.password || '',
    url: password?.url || '',
    notes: password?.notes || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>
          {password ? 'Update your password entry' : 'Add a new password entry'}
        </DialogDescription>
      </DialogHeader>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="title">Title *</Label>
          <Input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>
        
        <div>
          <Label htmlFor="username">Username</Label>
          <Input
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
          />
        </div>
        
        <div>
          <Label htmlFor="password">Password *</Label>
          <Input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        
        <div>
          <Label htmlFor="url">Website URL</Label>
          <Input
            id="url"
            name="url"
            type="url"
            value={formData.url}
            onChange={handleChange}
          />
        </div>
        
        <div>
          <Label htmlFor="notes">Notes</Label>
          <Textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={3}
          />
        </div>
        
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Saving...' : (password ? 'Update' : 'Create')}
        </Button>
      </form>
    </>
  );
}

// Loading skeleton
function PasswordManagerSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-64 mt-2" />
        </div>
        <Skeleton className="h-10 w-32" />
      </div>
      
      <Skeleton className="h-10 w-full" />
      
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-20 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}