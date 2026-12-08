"use client";

import { useLado } from "@/components/Lado";
import Escenas from "./Escenas";

/** Monta las escenas de nuevo al cambiar de lado, para que el recorrido parta en la primera. */
export default function Recorrido() {
  return <Escenas key={useLado().lado} />;
}
