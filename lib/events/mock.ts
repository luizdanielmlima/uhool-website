import type { PublicEvent } from "./types";

/** Sample events used until uhool-server exposes the public events API. */
export const mockEvents: PublicEvent[] = [
  {
    slug: "festival-sol-nascente",
    name: "Festival Sol Nascente",
    category: "Festival",
    visibility: "public",
    description:
      "<p>Dois palcos, doze horas de música e o nascer do sol na beira da praia.</p>" +
      "<p>Traga seu documento com foto. Proibida a entrada de bebidas.</p>",
    photoUrl: "/images/hero-stage.svg",
    startsAt: "2027-01-16T16:00:00-03:00",
    endsAt: "2027-01-17T06:00:00-03:00",
    timeZone: "America/Sao_Paulo",
    isOnline: false,
    venueName: "Praia do Forte",
    address: "Av. Beira Mar, 1000",
    city: "Florianópolis",
    state: "SC",
    latitude: -27.5954,
    longitude: -48.548,
    minimumAge: 18,
    organizer: {
      name: "Sol Nascente Produções",
      description: "Festas e festivais no litoral catarinense desde 2015.",
      email: "contato@solnascente.example",
    },
    ticketTypes: [
      {
        id: "t1",
        name: "Pista — 1º lote",
        priceCents: 8000,
        salesStartAt: null,
        availability: "sold_out",
      },
      {
        id: "t2",
        name: "Pista — 2º lote",
        priceCents: 12000,
        salesStartAt: null,
        availability: "on_sale",
      },
      {
        id: "t3",
        name: "Camarote Open Bar",
        priceCents: 35000,
        salesStartAt: "2026-12-20T12:00:00-03:00",
        availability: "upcoming",
      },
    ],
  },
  {
    slug: "aniversario-da-ana",
    name: "Aniversário da Ana",
    category: "Festa",
    visibility: "private",
    description: "<p>Festa fechada para convidados.</p>",
    photoUrl: null,
    startsAt: "2027-02-06T21:00:00-03:00",
    endsAt: "2027-02-07T03:00:00-03:00",
    timeZone: "America/Sao_Paulo",
    isOnline: false,
    venueName: "Salão Estrela",
    address: "Rua das Flores, 42",
    city: "São Paulo",
    state: "SP",
    latitude: null,
    longitude: null,
    minimumAge: null,
    organizer: { name: "Ana Souza", description: null, email: null },
    ticketTypes: [
      {
        id: "t4",
        name: "Convite",
        priceCents: 0,
        salesStartAt: null,
        availability: "on_sale",
      },
    ],
  },
];
