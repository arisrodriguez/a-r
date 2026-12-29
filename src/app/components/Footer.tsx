"use client";
import React from "react";

export default function Footer() {
  return (
    <footer className="flex flex-col py-16 mt-8 items-center justify-center text-sm text-gray-900 dark:text-gray-100">
      <p>© {new Date().getFullYear()} Aristides Rodríguez.</p>
    </footer>
  );
}
