import React, { useState } from "react";
import { api } from "../lib/api";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Sparkles, ArrowRight, ShieldCheck, Lock, User } from "lucide-react";

interface LoginPageProps {
  onLoginSuccess: () => void;
}

export function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isRegister) {
        await api.post("/auth/register", { username, password });
        // Auto login after registration
        const loginRes = await api.post<{ access_token: string }>("/auth/login", { username, password });
        localStorage.setItem("nexusrag_token", loginRes.access_token);
        onLoginSuccess();
      } else {
        const loginRes = await api.post<{ access_token: string }>("/auth/login", { username, password });
        localStorage.setItem("nexusrag_token", loginRes.access_token);
        onLoginSuccess();
      }
    } catch (err: any) {
      setError(err.message || "An authentication error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background/50 relative overflow-hidden px-4">
      {/* Background glowing effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-80 h-80 rounded-full bg-violet-500/10 blur-[100px] pointer-events-none" />

      <Card className="w-full max-w-md border-border/80 bg-card/75 backdrop-blur-md shadow-2xl relative">
        <CardHeader className="space-y-2 text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-primary to-violet-500 text-white shadow-lg shadow-primary/20">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground/90 to-primary">
              NexusRAG
            </span>
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">
            {isRegister ? "Create Enterprise Account" : "Sign In to Workspace"}
          </CardTitle>
          <CardDescription className="text-xs text-muted-foreground">
            {isRegister
              ? "Get started with your custom AI knowledge graph database"
              : "Enter your username and password to access files"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium">
                {error}
              </div>
            )}
            <div className="space-y-1">
              <Label htmlFor="username" className="text-xs text-muted-foreground font-medium">
                Username
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground/60" />
                <Input
                  id="username"
                  type="text"
                  placeholder="admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-9"
                  required
                />
              </div>
            </div>
            <div className="space-y-1">
              <Label htmlFor="password" className="text-xs text-muted-foreground font-medium">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground/60" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-9"
                  required
                />
              </div>
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-primary to-violet-600 hover:from-primary/95 hover:to-violet-600/95 text-white shadow-lg shadow-primary/10 transition-all font-semibold rounded-lg text-sm h-10 mt-2"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="h-4 w-4 border-2 border-white border-t-transparent animate-spin rounded-full" />
                  Processing...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-1.5">
                  {isRegister ? "Register Account" : "Access Workspace"}
                  <ArrowRight className="h-4 w-4" />
                </span>
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col gap-3 justify-center text-center border-t border-border/50 pt-4">
          <button
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
            }}
            className="text-xs text-muted-foreground hover:text-primary transition-colors font-medium underline underline-offset-4"
          >
            {isRegister ? "Already have an account? Sign in" : "Don't have an account? Sign up"}
          </button>
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground/60">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            <span>Secure Enterprise Identity Protection Enabled</span>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
