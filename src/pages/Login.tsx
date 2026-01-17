import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LogIn, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useAuthStore } from '@/stores/authStore';
import { mockApi } from '@/lib/mockApi';
import { loginSchema, type LoginFormData } from '@/lib/validations';
import authBg from '@/assets/auth-bg.jpg';

export function Login() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { login } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'manager' | 'keeper' | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const handleQuickLogin = (role: 'manager' | 'keeper') => {
    setSelectedRole(role);
    if (role === 'manager') {
      setValue('email', 'manager@slooze.com');
      setValue('password', 'password123');
    } else {
      setValue('email', 'keeper@slooze.com');
      setValue('password', 'password123');
    }
  };

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      const response = await mockApi.login(data as { email: string; password: string });
      login(response.user, response.token);
      
      toast({
        title: 'Welcome back!',
        description: `Logged in as ${response.user.name}`,
      });

      // Redirect based on role
      if (response.user.role === 'manager') {
        navigate('/dashboard');
      } else {
        navigate('/products');
      }
    } catch (error) {
      toast({
        title: 'Login failed',
        description: error instanceof Error ? error.message : 'Invalid credentials',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
      setSelectedRole(null);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src={authBg}
          alt="Authentication background"
          className="w-full h-full object-cover opacity-20 dark:opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-background" />
      </div>

      <Card className="w-full max-w-md glass-effect shadow-2xl">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-center mb-4">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
              <span className="text-white font-bold text-3xl">S</span>
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-center">Welcome to Slooze</CardTitle>
          <CardDescription className="text-center">
            Sign in to manage your commodities inventory
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="manager@slooze.xyz"
                {...register('email')}
                className={errors.email ? 'border-destructive' : ''}
                disabled={isLoading}
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                {...register('password')}
                className={errors.password ? 'border-destructive' : ''}
                disabled={isLoading}
              />
              {errors.password && (
                <p className="text-xs text-destructive">{errors.password.message}</p>
              )}
            </div>

            <Button type="submit" className="w-full gap-2" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4" />
                  Sign In
                </>
              )}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 space-y-3 p-4 rounded-lg bg-muted/50 border border-border/40">
            <p className="text-xs font-semibold text-muted-foreground">Quick Login:</p>
            
            <div className="space-y-2">
              <div className="text-xs">
                <p className="font-medium text-foreground">Manager Account</p>
                <p className="text-muted-foreground">manager@slooze.com / password123</p>
              </div>
              <Button
                type="button"
                variant={selectedRole === 'manager' ? 'default' : 'outline'}
                size="sm"
                className="w-full"
                onClick={() => handleQuickLogin('manager')}
                disabled={isLoading}
              >
                Use Manager Login
              </Button>
            </div>

            <div className="border-t border-border/40 pt-3">
              <div className="text-xs mb-2">
                <p className="font-medium text-foreground">Store Keeper Account</p>
                <p className="text-muted-foreground">keeper@slooze.com / password123</p>
              </div>
              <Button
                type="button"
                variant={selectedRole === 'keeper' ? 'default' : 'outline'}
                size="sm"
                className="w-full"
                onClick={() => handleQuickLogin('keeper')}
                disabled={isLoading}
              >
                Use Keeper Login
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
