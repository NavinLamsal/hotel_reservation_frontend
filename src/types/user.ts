export type User = {
    id: number
    name: string
    email: string
    email_verified_at: boolean
    phone_number: string
    role: "USER" | "ADMIN"
    profile_pic: string
    profile_ref: string
    user_status: "ADMIN"
    profile_status: "ACTIVE" | "INACTIVE" | "PENDING"
    created_at: Date
    updated_at: Date
    freebie_times: number
  }
  
  export type UserDetails = {
    id: number
    user_id: number
    fullname: string
    email: string
    phone_number: string | null
    profile_pic: string | null
    profile_ref: string | null
    gender: "MALE" | "FEMALE"
    dob_bs: string | null
    dob_ad: string | null
    religion: string | null
    caste: string | null
    martial_status: "UNMARRIED" | "MARRIED" | "DIVORCED" | "WIDOWED"
    nationality: string | null
    height: string | null
    weight: number | null
    skin_color: string | null
    facial_features: string | null
    hair_type: string | null
    hair_color: string | null
    voice_type: string | null
  
    p_country: string | null
    p_state: string | null
    p_district: string | null
    p_city: string | null
    p_ward_no: number | null
    p_tole: string | null
  
    t_country: string | null
    t_state: string | null
    t_district: string | null
    t_city: string | null
    t_ward_no: number | null
    t_tole: string | null
  
    education_level: string | null
    education_institution: string | null
    field_of_study: string | null
    education_status: "STUDYING" | "COMPLETED" | "DROPPED_OUT"
    occupation: string | null
    graduation_year: string | null
    worked_at: string | null
    work_experience: string | null
    work_location: string | null
    appox_income_yearly: string | null
  
    place_of_birth: string | null
    date_of_birth: string | null
    time_of_birth: string | null
    zodiac_sign: string | null
    nakshatra: string | null
    gana: string | null
    mangal_dosha: string | null
  
    values: string | null
    fashion: string | null
  
    created_at: Date
    updated_at: Date
  }