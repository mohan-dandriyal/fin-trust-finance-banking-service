"use client";

import ActionButton from "@/components/common/ActionButton";
import SectionHeader from "@/components/common/SectionHeader";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import {
  ChevronDown, Layers, Mail, MapPin, MessageSquare,
  Phone, PhoneCall, User, type LucideIcon,
} from "lucide-react";

import Container from "@/components/common/Container";
import { ContactData, ServicesData } from "@/types/template.type";

const fieldIcons: Record<string, LucideIcon> = { User, Mail, Phone, MessageSquare, Layers };

const fieldClass = "w-full rounded-lg border border-[#D8DED9] bg-white py-3 pr-3 pl-10 text-sm text-dark placeholder:text-dark/55 focus:border-[#008657] focus:outline-2 focus:outline-offset-2 focus:outline-[#008657]";

export default function ContactSection() {
  const {
    subtitle, title1, title2, description, image, imageAlt,
    formTitle, formDescription, contactInfo, fields, buttonText,
  } = ContactData;

  const contactMethods = [
    { label: contactInfo.label, value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/[^\d+]/g, "")}`, Icon: PhoneCall },
    { label: "Email Us", value: contactInfo.email, href: `mailto:${contactInfo.email}`, Icon: Mail },
    { label: "Visit Our Office", value: contactInfo.address, Icon: MapPin },
  ];

  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Form validated. Message delivery is not connected yet.");
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-white">
      <Container className="px-4 sm:px-0">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeader
            id="contact-title"
            eyebrow={subtitle}
            title={title1}
            accent={title2}
            description={description}
            layout="center"
            descriptionClassName="mx-auto max-w-[650px]"
          />
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-10">
          <div>
            <ul className="divide-y divide-[#D8E4DD]">
              {contactMethods.map(({ label, value, href, Icon }) => {
                const rowClass = "flex min-h-20 items-center gap-4 py-3";
                const details = (
                  <>
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-[#D6BD7F] text-[#806323] transition-colors group-hover:bg-[#FAF3E4]">
                      <Icon aria-hidden="true" size={22} strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0 border-l border-[#D8E4DD] pl-4">
                      <span className="block text-sm text-dark/75">{label}</span>
                      <span className="mt-0.5 block text-base font-bold wrap-anywhere text-[#043D30]">
                        {value}
                      </span>
                    </span>
                  </>
                );

                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} className={`${rowClass} group rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04583D]`}>
                        {details}
                      </a>
                    ) : (
                      <div className={rowClass}>{details}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="relative mt-4 aspect-video overflow-hidden rounded-2xl">
              <Image src={image} alt={imageAlt} fill sizes="(min-width: 64rem) 40vw, 90vw" className="object-cover" />
            </div>
          </div>

          <div className="rounded-3xl border border-[#D8E4DD] bg-white p-5 shadow-sm sm:p-8 lg:p-9">
            <h3 className="font-serif text-3xl leading-tight font-bold text-[#043D30] sm:text-4xl">{formTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-dark/75">{formDescription}</p>

            <form onSubmit={handleSubmit} onChange={() => setStatus("")} className="mt-6 grid gap-4 sm:grid-cols-2">
              {fields.map((field) => {
                const Icon = fieldIcons[field.icon] || User;
                const isTextarea = field.type === "textarea";
                const isSelect = field.type === "select";
                const id = `contact-${field.id}`;

                return (
                  <div key={field.id} className={isTextarea ? "sm:col-span-2" : undefined}>
                    <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-[#043D30]">
                      {field.label}
                      {!isSelect && <span aria-hidden="true" className="ml-1 text-[#943625]">*</span>}
                    </label>
                    <div className="relative">
                      <Icon aria-hidden="true" size={17} className="pointer-events-none absolute top-3.5 left-3.5 text-dark/65" />
                      {isTextarea ? (
                        <textarea id={id} name={field.id} placeholder={field.placeholder} required rows={4} className={fieldClass + " min-h-28 resize-y"} />
                      ) : isSelect ? (
                        <>
                          <select id={id} name={field.id} defaultValue="" className={fieldClass + " appearance-none pr-9"}>
                            <option value="">{field.placeholder}</option>
                            {ServicesData.services.map((service) => <option key={service.id} value={service.title}>{service.title}</option>)}
                          </select>
                          <ChevronDown aria-hidden="true" size={16} className="pointer-events-none absolute top-3.5 right-3.5 text-dark" />
                        </>
                      ) : (
                        <input id={id} name={field.id} type={field.type} placeholder={field.placeholder} required className={fieldClass} />
                      )}
                    </div>
                  </div>
                );
              })}
              <ActionButton type="submit" className="w-full sm:col-span-2">
                {buttonText}
              </ActionButton>
              {status && <p role="status" className="text-sm text-dark/75 sm:col-span-2">{status}</p>}
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
