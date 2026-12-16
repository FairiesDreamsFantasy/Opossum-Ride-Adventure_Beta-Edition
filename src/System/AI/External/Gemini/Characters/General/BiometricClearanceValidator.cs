// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Gemini Characters Biometric Clearance Validator (C#)

using System;

namespace OpossumRide.Gemini.Characters
{
    public static class BiometricClearanceValidator
    {
        public const double JillMinShoulderIn = 60.0;
        public const double JillMinLengthIn = 84.0;
        public const double JackMinShoulderIn = 36.0;
        public const double JackMinLengthIn = 58.0;

        public static bool ValidateMount(bool isFemale, double shoulderIn, double bodyLengthIn)
        {
            return isFemale
                ? (shoulderIn >= JillMinShoulderIn && bodyLengthIn >= JillMinLengthIn)
                : (shoulderIn >= JackMinShoulderIn && bodyLengthIn >= JackMinLengthIn);
        }
    }
}
