import { isPossiblePhoneNumber } from "react-phone-number-input"
import { z } from "zod"
import { zodSecurePassword } from "./changePasswordSchema"

const offensiveWords = [
  "Bandar Ko Chaak",
  "Bhalu",
  "Chick-day",
  "Chickne",
  "Dhoti",
  "Goo kha",
  "Gula chus randi",
  "Jantha",
  "Kangres",
  "Lado",
  "Lado chus",
  "Lado kha",
  "Lado ko tuppo",
  "Lang Lang",
  "Maa Rondi!",
  "Maa chikni",
  "Machikne",
  "Madhesi",
  "Morr Sali Morr!",
  "Muji",
  "Prachanda",
  "Puti Chat Chu",
  "Putin Chaat",
  "Tutturay",
  "beshya",
  "bhalu ko poi",
  "chaak ko pwal",
  "chahk",
  "chahk ko dulka",
  "chak cha",
  "condo",
  "condo hannay",
  "dudh",
  "fushi kha",
  "gand faat cha",
  "goo kha",
  "goo khai-ra morr",
  "gula kha",
  "kukur chikni",
  "laando kha",
  "lado",
  "lado cocha",
  "lamto",
  "ma shaala",
  "maa chikney!",
  "mandale",
  "maobadi",
  "mero fushi kha",
  "moot",
  "mootday",
  "moreko",
  "moreko manchi",
  "morryo",
  "murda",
  "muzy",
  "pahadi",
  "randi ko choro",
  "pinko",
  "puti kha",
  "randiko choro",
  "sungghur",
  "turi tauke",
  "bastard",
  "bitch",
  "blow job",
  "blowjob",
  "boob",
  "boobs",
  "bullshit",
  "cunt",
  "cyberfuck",
  "damn",
  "dick",
  "dildo",
  "dyke",
  "fag",
  "faggot",
  "fuck",
  "fuck you",
  "fucking",
  "fudge packer",
  "fudgepacker",
  "hell",
  "homo",
  "jack off",
  "jerk off",
  "jizz",
  "knob",
  "lesbian",
  "masturbate",
  "nigger",
  "penis",
  "poop",
  "porn",
  "pornography",
  "prick",
  "pussy",
  "queer",
  "scrotum",
  "sex",
  "shit",
  "shitty",
  "s Hit",
  "slut",
  "smegma",
  "sperm",
  "spunk",
  "twat",
  "vagina",
  "wank",
  "whore",
]

export const signUpSchema = z
  .object({
    fullname: z
      .string()
      .min(1, {
        message: "Fullname is required",
      })
      .refine(
        (name) => {
          const lowerCaseName = name.toLowerCase()
          return !offensiveWords.some((offensiveWord) =>
            lowerCaseName.includes(offensiveWord.toLowerCase())
          )
        },
        {
          message: "Please do not use offensive words.",
        }
      )
      .refine((value) => value.split(" ").length > 1, {
        message: "Please enter your full name.",
      }),

    email: z.string().email({
      message: "Invalid email address.",
    }),
    password: zodSecurePassword(z.string()),
    cpassword: zodSecurePassword(z.string()),
    phone_number: z.coerce
      .string()
      .min(1, {
        message: "Invalid phone number",
      })
      .refine(
        (value) => {
          const phoneNumber = isPossiblePhoneNumber(value)
          return phoneNumber
        },
        {
          message: "Invalid phone number",
        }
      ),
  })
  .refine((data) => data.password === data.cpassword, {
    path: ["cpassword"],
    message: "Passwords do not match",
  })

export type SignUpInput = z.infer<typeof signUpSchema>
