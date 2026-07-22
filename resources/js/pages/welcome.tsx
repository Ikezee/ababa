import { Head, Link, usePage } from '@inertiajs/react';
import {
  Sparkles, Mail, Layers, ShieldCheck,
  Phone, Globe, ChevronRight, FileDown,
  Clock, FormInput, BookOpen, LifeBuoy,
  GraduationCap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { dashboard, login, register } from '@/routes';

const sidebarLinks = [
  { name: 'Email', icon: Mail, href: '#' },
  { name: 'AbabaQ', icon: Layers, href: '#' },
  { name: 'MyZurich', icon: ShieldCheck, href: '#' },
  { name: 'Phone Book', icon: Phone, href: '#' },
  { name: 'Website', icon: Globe, href: '#' },
];

const essentialsLinks = [
  'Pulse survey and Results',
  'Current Map',
  'Emergency Procedures (inc. security)',
  'Latest news & events',
  'Academic schools',
  'Semester & dates',
  'Users home page',
];

const supportLinks = [
  'Audio vissual support',
  'Timetables',
  'Facilities management',
  'Finance staff',
  'IT support staff',
  'Procurement',
  'Information service centre',
  'Information services office',
  'Library',
  'Academic governance and quality enhancement',
  'Risk management',
];

const staffDevelopmentLinks = [
  'Induction of New Staff',
  'Graduate School Research Training',
  'Ababa lead',
  'Feedback for Future Learning',
  'Learning Development Centres',
  'Organisational Development',
  'Staff Exchanges',
  'Vacancies',
  'Work Based Learning',
];

export default function Welcome() {
  const { auth } = usePage().props;
  const isAuthenticated = Boolean(auth?.user);

  return (
    <>
      <Head title="Welcome to ABABAQ" />

      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50 font-sans">

        {/* Header Area */}
        <header className="sticky top-0 z-10 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
          <div className="mx-auto flex w-full max-w-350 flex-col items-center justify-between gap-4 p-4 md:flex-row md:px-6">

            <div className="flex w-full items-center justify-between gap-3 md:w-auto md:justify-start">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                  <Sparkles className="size-5" />
                </div>
                <span className="text-xl font-bold tracking-tight uppercase">
                  ABABA
                </span>
              </div>

              <div className="flex items-center gap-2 md:hidden">
                {isAuthenticated ? (
                  <Button size="sm" asChild>
                    <Link href={dashboard()}>Dashboard</Link>
                  </Button>
                ) : (
                  <Button size="sm" asChild>
                    <Link href={login()}>Log in</Link>
                  </Button>
                )}
              </div>
            </div>

            <div className="px-4 text-center">
              <h1 className="text-base font-medium sm:text-lg md:text-xl">
                Welcome to ABABAQ, your new user and staff portal.
              </h1>
            </div>

            <div className="hidden shrink-0 items-center gap-3 md:flex">
              {isAuthenticated ? (
                <Button asChild>
                  <Link href={dashboard()}>Open dashboard</Link>
                </Button>
              ) : (
                <>
                  <Button variant="outline" asChild>
                    <Link href={login()}>Log in</Link>
                  </Button>
                  <Button asChild>
                    <Link href={register()}>Create account</Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="mx-auto flex w-full max-w-350 flex-col gap-6 p-4 md:flex-row md:px-6 md:py-8">

          {/* Left Column: Sidebar */}
          <aside className="w-full shrink-0 md:w-64">
            <nav className="scrollbar-hide flex flex-row gap-2 overflow-x-auto pb-2 md:flex-col md:pb-0">
              {sidebarLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="flex w-full shrink-0 items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <link.icon className="size-5 text-primary" />
                  {link.name}
                </a>
              ))}
            </nav>
          </aside>

          {/* Right Area: Main Grid */}
          <main className="flex-1">
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

              {/* --- ROW 1 --- */}

              {/* Column 1: Essentials */}
              <Card className="flex flex-col overflow-hidden shadow-sm">
                <CardHeader className="shrink-0 bg-slate-100/50 pb-4 dark:bg-slate-800/50">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <BookOpen className="size-5 text-primary" />
                    Essentials
                  </CardTitle>
                </CardHeader>
                <div className="h-40 w-full shrink-0 border-b border-slate-200 dark:border-slate-800">
                  <img
                    src="/thedigitalartist-ai-generated-8166814_1920.jpg"
                    alt="City map representing campus essentials"
                    className="size-full object-cover"
                  />
                </div>
                <CardContent className="flex-1 pt-4">
                  <ul className="space-y-2.5">
                    {essentialsLinks.map((item) => (
                      <li key={item}>
                        <a href="#" className="group flex items-center text-sm text-slate-600 transition-colors hover:text-primary dark:text-slate-300 dark:hover:text-primary">
                          <ChevronRight className="mr-2 size-3.5 opacity-50 transition-transform group-hover:translate-x-1" />
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Column 2: Support */}
              <Card className="flex flex-col overflow-hidden shadow-sm">
                <CardHeader className="shrink-0 bg-slate-100/50 pb-4 dark:bg-slate-800/50">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <LifeBuoy className="size-5 text-primary" />
                    Support
                  </CardTitle>
                </CardHeader>
                <div className="h-40 w-full shrink-0 border-b border-slate-200 dark:border-slate-800">
                  <img
                    src="/thedigitalartist-computer-8045000_1920.jpg"
                    alt="Infrastructure and IT networks"
                    className="size-full object-cover"
                  />
                </div>
                <CardContent className="flex-1 pt-4">
                  <ul className="space-y-2.5">
                    {supportLinks.map((item) => (
                      <li key={item}>
                        <a href="#" className="group flex items-center text-sm text-slate-600 transition-colors hover:text-primary dark:text-slate-300 dark:hover:text-primary">
                          <ChevronRight className="mr-2 size-3.5 opacity-50 transition-transform group-hover:translate-x-1" />
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Column 3: Staff Development */}
              <Card className="flex flex-col overflow-hidden shadow-sm">
                <CardHeader className="shrink-0 bg-slate-100/50 pb-4 dark:bg-slate-800/50">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <GraduationCap className="size-5 text-primary" />
                    Staff Development
                  </CardTitle>
                </CardHeader>
                <div className="h-40 w-full shrink-0 border-b border-slate-200 dark:border-slate-800">
                  <img
                    src="/istockphoto-1839464937-1024x1024.jpg"
                    alt="Training and interacting with new technology"
                    className="size-full object-cover"
                  />
                </div>
                <CardContent className="flex-1 pt-4">
                  <ul className="space-y-2.5">
                    {staffDevelopmentLinks.map((item) => (
                      <li key={item}>
                        <a href="#" className="group flex items-center text-sm text-slate-600 transition-colors hover:text-primary dark:text-slate-300 dark:hover:text-primary">
                          <ChevronRight className="mr-2 size-3.5 opacity-50 transition-transform group-hover:translate-x-1" />
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* --- ROW 2 --- */}

              {/* Bottom Column 1: Research */}
              <Card className="border-t-4 border-t-blue-500 shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Research</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="mt-2 w-full justify-start" asChild>
                    <a href="#">
                      <FileDown className="mr-2 size-4" />
                      Download template
                    </a>
                  </Button>
                </CardContent>
              </Card>

              {/* Bottom Column 2: Health and Welfare */}
              <Card className="border-t-4 border-t-emerald-500 shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Health and welfare</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center">
                  <div className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-md bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    <Clock className="size-4" />
                    Coming Soon
                  </div>
                </CardContent>
              </Card>

              {/* Bottom Column 3: Policies and Project */}
              <Card className="border-t-4 border-t-purple-500 shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Policies and Project</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button className="mt-2 w-full justify-start" asChild>
                    <a href="#">
                      <FormInput className="mr-2 size-4" />
                      Complete this form
                    </a>
                  </Button>
                </CardContent>
              </Card>

            </div>
          </main>
        </div>
      </div>
    </>
  );
}
