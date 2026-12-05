import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-24 text-center">
      <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl shadow-lg">
        <Image
          src="/images/branding/logo-commune-malika.png"
          alt="Logo officiel de la Commune de Malika"
          width={96}
          height={96}
          className="h-full w-full object-contain p-2"
        />
      </div>
      <p className="mt-8 text-sm font-bold uppercase tracking-wider text-primary-600">Erreur 404</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900">
        Page introuvable
      </h1>
      <p className="mt-4 max-w-md text-slate-600">
        La page que vous recherchez n&apos;existe pas ou a été déplacée. Retournez à l&apos;accueil
        pour poursuivre votre navigation sur le portail de la Commune de Malika.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          Retour à l&apos;accueil
        </Link>
        <Link href="/plan-du-site" className="btn-outline">
          Voir le plan du site
        </Link>
      </div>
    </main>
  );
}