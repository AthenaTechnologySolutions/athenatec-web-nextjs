import Image from "next/image";

export type ClientLogo = {
  src: string;
  name: string;
};

export const logos: ClientLogo[] = [
  { src: "/assets/Clients/Conformis.webp", name: "Conformis" },
  { src: "/assets/Clients/Dexcom.webp", name: "Dexcom" },
  { src: "/assets/Clients/Edtech.webp", name: "EdTech" },
  { src: "/assets/Clients/Emcore.webp", name: "EMCORE" },
  { src: "/assets/Clients/Enovix.webp", name: "Enovix" },
  { src: "/assets/Clients/Finisar.webp", name: "Finisar" },
  {
    src: "/assets/Clients/InnovaFlex_Foundry.webp",
    name: "InnovaFlex Foundry",
  },
  { src: "/assets/Clients/Lumentum.webp", name: "Lumentum" },
  { src: "/assets/Clients/Marki.webp", name: "Marki Microwave" },
  { src: "/assets/Clients/Miasole.webp", name: "MiaSole" },
  { src: "/assets/Clients/mission-solar.webp", name: "Mission Solar" },
  { src: "/assets/Clients/Neophotonics.webp", name: "NeoPhotonics" },
  { src: "/assets/Clients/Nevro.webp", name: "Nevro" },
  { src: "/assets/Clients/Penumbra.webp", name: "Penumbra" },
  { src: "/assets/Clients/PSi-Quantum.webp", name: "PsiQuantum" },
  {
    src: "/assets/Clients/View-Dynamic-Glass.webp",
    name: "View Dynamic Glass",
  },
  { src: "/assets/Clients/Raxium.webp", name: "Raxium" },
  { src: "/assets/Clients/VLAVI.webp", name: "VIAVI Solutions" },
];

export default function ClientLogos() {
  return (
    <div className="client-logos">
      {logos.map((logo) => (
        <div key={logo.src} className="logo-item">
          <Image
            src={logo.src}
            alt={logo.name}
            width={140}
            height={56}
            sizes="140px"
            className="h-auto w-auto object-contain"
            style={{ width: "auto", height: "auto" }}
            quality={80}
          />
        </div>
      ))}
    </div>
  );
}
