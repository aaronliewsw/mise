import { useGoogleLogin } from '@react-oauth/google';
import {
  ChefHat,
  ShoppingCart,
  Calendar,
  ListChecks,
  Clock,
  Wifi,
  ArrowRight,
} from 'lucide-react';
import { useAuthStore } from '../stores/useAuthStore';

interface LandingPageProps {
  onLoginSuccess: () => void;
}

export function LandingPage({ onLoginSuccess }: LandingPageProps) {
  const { setUser } = useAuthStore();

  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        // Fetch user info from Google
        const userInfoResponse = await fetch(
          'https://www.googleapis.com/oauth2/v3/userinfo',
          {
            headers: {
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
          }
        );
        const userInfo = await userInfoResponse.json();

        setUser(
          {
            id: userInfo.sub,
            email: userInfo.email,
            name: userInfo.name,
            picture: userInfo.picture,
          },
          tokenResponse.access_token
        );

        onLoginSuccess();
      } catch (error) {
        console.error('Failed to fetch user info:', error);
      }
    },
    onError: () => {
      console.log('Login failed');
    },
  });

  return (
    <div className="min-h-screen bg-ivory-mist">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-ivory-mist/95 backdrop-blur-sm border-b border-alabaster-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <ChefHat className="h-8 w-8 text-olive-leaf" />
              <span className="text-2xl font-bold text-olive-leaf">Mise</span>
            </div>
            <button
              onClick={() => login()}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-alabaster-grey rounded-lg hover:border-olive-leaf hover:shadow-sm transition-all duration-200 cursor-pointer"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span className="text-olive-leaf font-medium">Sign in with Google</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-olive-leaf leading-tight">
            Plan your week's meals,
            <br />
            <span className="text-palm-leaf">get one smart shopping list.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-olive-leaf/80 max-w-2xl mx-auto">
            Mise brings order to your kitchen. From mise en place — the art of "putting in place" —
            we help you reduce meal planning from a 30-minute weekly chore to a 5-minute task.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => login()}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-olive-leaf text-white rounded-lg font-semibold text-lg hover:bg-olive-leaf/90 transition-colors duration-200 cursor-pointer"
            >
              Get Started Free
              <ArrowRight className="h-5 w-5" />
            </button>
            <a
              href="#features"
              className="flex items-center justify-center px-8 py-4 border-2 border-olive-leaf text-olive-leaf rounded-lg font-semibold text-lg hover:bg-olive-leaf/5 transition-colors duration-200"
            >
              See How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-olive-leaf text-center mb-12">Sound familiar?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { emoji: '📸', problem: 'Recipes scattered everywhere', description: 'Saved across bookmarks, screenshots, cookbooks, and memory' },
              { emoji: '📝', problem: 'Manual list creation', description: 'Writing shopping lists by hand, often forgetting ingredients' },
              { emoji: '🛒', problem: 'Inefficient shopping', description: 'Wandering supermarket aisles without logical grouping' },
            ].map((item, index) => (
              <div key={index} className="p-6 bg-ivory-mist rounded-xl border border-alabaster-grey">
                <span className="text-4xl mb-4 block">{item.emoji}</span>
                <h3 className="text-xl font-semibold text-olive-leaf mb-2">{item.problem}</h3>
                <p className="text-olive-leaf/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-olive-leaf">
              Everything you need, nothing you don't
            </h2>
            <p className="mt-4 text-lg text-olive-leaf/70 max-w-2xl mx-auto">
              A minimal, fast, offline-capable app that does one thing well: helps you plan meals and shop smarter.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: ChefHat, title: 'Recipe Library', description: 'One searchable place for all your recipes. Filter by cuisine, meal type, or ingredients.' },
              { icon: Calendar, title: 'Weekly Meal Planning', description: 'Drag and drop recipes into your week. Breakfast, lunch, and dinner covered.' },
              { icon: ShoppingCart, title: 'Smart Shopping Lists', description: 'Auto-generated from your meal plan with quantities aggregated across recipes.' },
              { icon: ListChecks, title: 'Aisle-Grouped Items', description: 'Shopping list organized by supermarket section. No more backtracking.' },
              { icon: Clock, title: 'Pantry Subtraction', description: 'Mark what you already have. Only buy what you need.' },
              { icon: Wifi, title: 'Works Offline', description: 'Full functionality without internet. Perfect for in-store shopping.' },
            ].map((feature, index) => (
              <div key={index} className="p-6 bg-white rounded-xl border border-alabaster-grey hover:border-palm-leaf hover:shadow-md transition-all duration-200">
                <feature.icon className="h-10 w-10 text-olive-leaf mb-4" />
                <h3 className="text-xl font-semibold text-olive-leaf mb-2">{feature.title}</h3>
                <p className="text-olive-leaf/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-olive-leaf text-center mb-16">How it works</h2>
          <div className="space-y-12">
            {[
              { step: '1', title: 'Add your recipes', description: 'Build your personal recipe library. Add your favorites with ingredients, instructions, and cooking times.' },
              { step: '2', title: 'Plan your week', description: 'Assign recipes to days and meals. Adjust servings for your household size.' },
              { step: '3', title: 'Shop with confidence', description: 'Get an automatically generated shopping list, organized by aisle, with exact quantities.' },
            ].map((item, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-olive-leaf text-white rounded-full flex items-center justify-center text-xl font-bold">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-olive-leaf mb-2">{item.title}</h3>
                  <p className="text-olive-leaf/70 text-lg">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-olive-leaf">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to simplify your meal planning?
          </h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Join home cooks who save hours every week with Mise. Free to use, no credit card required.
          </p>
          <button
            onClick={() => login()}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-olive-leaf rounded-lg font-semibold text-lg hover:bg-ivory-mist transition-colors duration-200 cursor-pointer"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Get Started with Google
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-ivory-mist border-t border-alabaster-grey">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <ChefHat className="h-6 w-6 text-olive-leaf" />
              <span className="text-xl font-bold text-olive-leaf">Mise</span>
            </div>
            <p className="text-olive-leaf/60 text-sm">
              From mise en place — "putting in place" — the foundation of every great meal.
            </p>
            <p className="text-olive-leaf/60 text-sm">
              &copy; {new Date().getFullYear()} Mise. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
