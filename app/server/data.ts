import type { User } from '../src/api/types.js'

export const AVATAR_CLINICIAN =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDuZUYy-OHa5cKeKbOCGdVWhCIFAvSVIdAH5L4QKnQ0Eoq5kYO507gyPbKZc_VjuAcWf1sO_HlfYbBvc8gO6FnBhF8cr_lGWLRxLwxKWpuvIFoabB0O9ELyxYDQGgg9c4Gf4QTbRrP45UpLtu7kiklxbfDPnQRkpkpFbT4G4XiJVuDplCM0aQBHLVc2PJI5ZCl4eWfieF17R3PGcYc4HUGJVXhgA3Hiu23-wFBpyWgKSjQCd_TsN3Gf1NyChgilf8LxVv68HgwA0SA'

export const AVATAR_ADMIN =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCtF-CFYnq2g_za_faCQSVVXXj4Rir8F4dF2xHNFYiW7sydg7He3TY2G9MhlZaBsfJxogB5E35OsZX7erUqQLD0JTWY8rkj68AJ71t29E3q930XfM8LbfsTeNWSn08tn5H274ze-CQrVC-I55z9kQOU45slwHmbzqOFVj8zl6iEx50H9YXz1U6uOBz2KvHIuclHkCOtRHQkduaGXxwiAY_FvTWv_TFVokAEMhzGeMK3ZbTBgADNp5aOBmEHJ8ptJBTEB8QgtQHWupM'

export const AVATAR_PATIENT =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBpzRBgv3lrAcMHZUYJjA7oUS3C6nGc7iawzLY_GgtA-tAQlNqX96CaPOorn0AkiUlaqFORp3TZpecpaOShUSLhm4NrJtBYTGj1L5a0UUGQXK_bQaqm0_819eBFuwkxPmRq4NsC0wZTYuajYKDpHBQLO5gvj6XCX0a68GTW2UfEi6QPbDkgRCyRCMmrkY-wss8Tji8rlqkLCBMSisXaBOlxir8ADLipe3gvtEF77fY_K7M6_H5oSA9Yq40PHGtuKnQRBvivynO-2oM'

export function sanitizeUser(user: User & { passwordHash?: string }): User {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    avatar: user.avatar,
    title: user.title,
  }
}
