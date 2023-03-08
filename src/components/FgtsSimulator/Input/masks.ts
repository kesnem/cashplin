import React from "react";

export function cep(e: React.FormEvent<HTMLInputElement>) {
  e.currentTarget.maxLength = 12;
  let value = e.currentTarget.value;
  value = value.replace(/\D/g, "");
  value = value.replace(/^(\d{1})(\d)/g, "$1.$2");
  e.currentTarget.value = value;
  return e;
}

export function addPointInNumber(e: React.FormEvent<HTMLInputElement>) {
  let value = e.currentTarget.value;
  value = value.replace(/\D/g, "").replace(/(\d{1})/, "$1.");
  return value;
}

export function phoneNumberMask(e: React.FormEvent<HTMLInputElement>) {
  let value = e.currentTarget.value;

  value = value
    .replace(/\D/g, "")
    .replace(/(\d{2})(\d)/, "($1)$2")
    .replace(/(\d{5})(\d)/, "$1-$2")
    .replace(/(-\d{4})\d+?$/, "$1");

  return value;
}

export function currency(e: React.FormEvent<HTMLInputElement>) {
  e.currentTarget.maxLength = 12;
  let value = e.currentTarget.value;
  value = value.replace(/\D/g, "");
  value = value.replace(/(\d)(\d{2})$/g, "$1,$2");
  value = value.replace(/(?=(\d{3})+(\D))\B/g, ".");
  e.currentTarget.value = value;
  return e;
}

export function Date(e: React.FormEvent<HTMLInputElement>) {
  e.currentTarget.maxLength = 8;
  let value = e.currentTarget.value;
  value = value.replace(/\D/g, "");
  value = value.replace(/(\d)(\d{2})$/g, "$1/$2");
  value = value.replace(/(?=(\d{2})+(\D))\B/g, "/");
  e.currentTarget.value = value;
  return e;
}
