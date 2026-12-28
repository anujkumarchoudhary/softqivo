import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";

type HeadingPart = {
  text: string;
  color?: string;
  font?: string;
  style?: string;
  size?: string;
  weight?: string | number;
  lineHeight?: string | number;
  letterSpacing?: string;
  gradient?: string;
  className?: string;
};

type HeadingProps = {
  label?: string;
  isVarticle?: boolean;
  isButtonRightEnd?: boolean;
  isAccentCircle?: boolean;
  isAccentLine?: boolean;
  isSparkles?: boolean;

  labelColor?: string;
  accentColor?: string;
  description?: string;

  headingParts?: HeadingPart[];

  textColor?: string;
  descColor?: string;

  labelBorderStart?: string;
  labelBorderEnd?: string;

  isDart?: boolean;
  isCenter?: boolean;
  isVisible?: boolean;
  isGradient?: boolean;

  gradient?: string;

  // Break line after this heading part index
  breakIndex?: number;

  className?: string;

  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
};

const fontMap: Record<string, string> = {
  playfair: "var(--font-playfair-display)",
  geist: "var(--font-geist-sans)",
  "geist-mono": "var(--font-geist-mono)",
  kanit: "var(--font-kanit)",
};

const headingDefaults = {
  h1: {
    fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
    fontWeight: 600,
    lineHeight: "clamp(1.1, 1.2, 1.25)",
  },
  h2: {
    fontSize: "clamp(2rem, 4vw, 3rem)",
    fontWeight: 700,
    lineHeight: "clamp(1.2, 1.15, 1.2)",
  },
  h3: {
    fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
    fontWeight: 600,
    lineHeight: "clamp(1.2, 1.15, 1.2)",
  },
  h4: {
    fontSize: "clamp(1.25rem, 2.5vw, 1.875rem)",
    fontWeight: 600,
    lineHeight: "clamp(1.2, 1.25, 1.3)",
  },
  h5: {
    fontSize: "clamp(1.125rem, 2vw, 1.5rem)",
    fontWeight: 600,
    lineHeight: "clamp(1.2, 1.25, 1.3)",
  },
  h6: {
    fontSize: "clamp(1rem, 1.5vw, 1.25rem)",
    fontWeight: 600,
    lineHeight: "clamp(1.25, 1.3, 1.35)",
  },
};

const Heading = ({
  label,
  labelColor,
  isVarticle,
  isButtonRightEnd,
  accentColor,
  isSparkles,
  isAccentCircle,
  isAccentLine,
  description,
  headingParts,
  textColor = "#000000",
  isDart = false,
  isCenter = false,
  isVisible = true,
  breakIndex,
  isGradient = false,
  gradient,
  className = "",
  as: Tag = "h2",
}: HeadingProps) => {
  const defaultHeading = headingDefaults[Tag];
  return (
    <div className={`w-full space-y-3  ${isCenter ? "text-center" : ""}`}>
      {/* Label */}
      {label && (
        <div
          className={``}
        >
          {isSparkles && <div className={`flex items-center gap-5 justify-center lg:justify-normal  ${isCenter ? "text-center w-fit mx-auto" : "w-full"}`}>
            <span
              className="
                flex
                h-8
                w-8
                items-center
                justify-center
                rounded-full
                border
                border-white/10
                bg-white/[0.04]
              "
            >
              <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            </span>
            <span
              className={`
        uppercase inline-block
        rounded-full
        bg-transparent
        px-0 py-2
        text-[10px]
        lg:text-[12px]
        tracking-[0.25em]
        font-semibold
      `}
              style={{
                color: labelColor ?? textColor,
              }}
            >
              {label}
            </span>
          </div>}
          {isAccentCircle && (
            <div className={`flex items-center gap-5 justify-center lg:justify-normal  ${isCenter ? "text-center w-fit mx-auto" : "w-full"}`}>
              <span
                className="h-2.5 w-2.5 animate-pulse rounded-full"
                style={{
                  backgroundColor: accentColor ?? "#A855F7",
                  boxShadow: `0 0 12px ${accentColor ?? "#A855F7"}`,
                }}
              />
              <span
                className={`
        uppercase inline-block
        rounded-full
        bg-transparent
        px-0 py-2
        text-[10px]
        lg:text-[12px]
        tracking-[0.25em]
        font-semibold
      `}
                style={{
                  color: labelColor ?? textColor,
                }}
              >
                {label}
              </span>
            </div>
          )}

          {isAccentLine && <div className={`flex items-center gap-2 lg:gap-5 justify-start lg:justify-normal  ${isCenter ? "text-center w-fit mx-auto" : "w-full"}`}>
            <span className="h-px w-4 lg:w-7 1animate-ping" style={{ backgroundColor: accentColor ?? "#A855F7", animationDelay: "0s", }} />

            <span
              className={`
        uppercase inline-block
        rounded-full
        bg-transparent
        px-0 py-2
        text-[10px]
        lg:text-[12px]
        tracking-[0.25em]
        font-semibold
      `}
              style={{
                color: labelColor ?? textColor,
              }}
            >
              {label}
            </span>
            {/* <span className="h-px w-4 lg:w-7 1animate-ping" 
            style={{ backgroundColor: accentColor ?? "#A855F7", animationDelay: "0.5s", }} 
            
            /> */}
          </div>}
        </div>
      )}

      {isVarticle ?
        <div className="grid grid-cols-[45%_45%] w-full justify-between">
          {/* Heading */}
          <div className="">
            <Tag
              className={`
    transition-all text-center duration-700 delay-150
    ${isCenter ? "text-center" : "text-left"}
    ${className}
    ${isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
                }
  `}
            >
              {(() => {
                let wordCount = 0;

                return headingParts?.map((part, partIndex) => {
                  const isPartGradient = Boolean(part.gradient);

                  // Split while preserving whitespace
                  const words = part.text.split(/(\s+)/);

                  return (
                    <span key={partIndex}>
                      {words.map((word, wordIndex) => {
                        const isWhitespace = /^\s+$/.test(word);

                        if (isWhitespace) {
                          return word;
                        }

                        wordCount++;

                        const shouldBreak = wordCount === breakIndex;

                        return (
                          <span key={wordIndex}>
                            <span
                              className={`inline ${part.className ?? ""}`}
                              style={{
                                color: isPartGradient
                                  ? "transparent"
                                  : part.color ?? textColor,

                                backgroundImage: isPartGradient
                                  ? part.gradient
                                  : undefined,

                                backgroundClip: isPartGradient
                                  ? "text"
                                  : undefined,

                                WebkitBackgroundClip: isPartGradient
                                  ? "text"
                                  : undefined,

                                WebkitTextFillColor: isPartGradient
                                  ? "transparent"
                                  : undefined,

                                fontFamily: part.font
                                  ? fontMap[part.font] || part.font
                                  : undefined,

                                fontStyle: part.style,

                                fontSize:
                                  part.size ?? defaultHeading.fontSize,

                                fontWeight:
                                  part.weight ?? defaultHeading.fontWeight,

                                lineHeight:
                                  part.lineHeight ?? defaultHeading.lineHeight,

                                letterSpacing:
                                  part.letterSpacing ?? undefined,
                              }}
                            >
                              {word}
                            </span>

                            {shouldBreak && <br />}
                          </span>
                        );
                      })}
                    </span>
                  );
                });
              })()}
            </Tag>

            {/* Description */}
            {(!isButtonRightEnd && description) && (
              <p
                className={`
      transition-all
      duration-700
      delay-300
      leading-8
      ${isCenter
                    ? "mx-auto text-center"
                    : "mx-auto lg:mx-0 text-left lg:w-full"
                  }
      ${isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                  }
      mt-2 lg:mt-2
    `}
                style={{
                  color: textColor,
                }}
              >
                {description}
              </p>
            )}
          </div>
          <div className="flex  justify-end h-fit">
            {/* Description */}
            {(isButtonRightEnd && description) && (
              <p
                className={`
      transition-all
      duration-700
      delay-300
      leading-8
      ${isCenter
                    ? "mx-auto text-center"
                    : "mx-auto lg:mx-0 text-left lg:w-full"
                  }
      ${isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                  }
      mt-2 lg:mt-2
    `}
                style={{
                  color: textColor,
                }}
              >
                {description}
              </p>
            )}
            <Link
              href="/contact"
              className="inline-flex w-fit items-center gap-3 rounded-full border border-gray-300 px-6 py-3.5 text-sm font-semibold text-gray-900 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
            >
              Discuss Your Project
              <ArrowUpRight size={18} />
            </Link>
          </div>

        </div>
        :
        <div>
          {/* Heading */}
          <Tag
            className={`
    transition-all text-center duration-700 delay-150
    ${isCenter ? "text-center" : "text-left"}
    ${className}
    ${isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
              }
  `}
          >
            {(() => {
              let wordCount = 0;

              return headingParts?.map((part, partIndex) => {
                const isPartGradient = Boolean(part.gradient);

                // Split while preserving whitespace
                const words = part.text.split(/(\s+)/);

                return (
                  <span key={partIndex}>
                    {words.map((word, wordIndex) => {
                      const isWhitespace = /^\s+$/.test(word);

                      if (isWhitespace) {
                        return word;
                      }

                      wordCount++;

                      const shouldBreak = wordCount === breakIndex;

                      return (
                        <span key={wordIndex}>
                          <span
                            className={`inline ${part.className ?? ""}`}
                            style={{
                              color: isPartGradient
                                ? "transparent"
                                : part.color ?? textColor,

                              backgroundImage: isPartGradient
                                ? part.gradient
                                : undefined,

                              backgroundClip: isPartGradient
                                ? "text"
                                : undefined,

                              WebkitBackgroundClip: isPartGradient
                                ? "text"
                                : undefined,

                              WebkitTextFillColor: isPartGradient
                                ? "transparent"
                                : undefined,

                              fontFamily: part.font
                                ? fontMap[part.font] || part.font
                                : undefined,

                              fontStyle: part.style,

                              fontSize:
                                part.size ?? defaultHeading.fontSize,

                              fontWeight:
                                part.weight ?? defaultHeading.fontWeight,

                              lineHeight:
                                part.lineHeight ?? defaultHeading.lineHeight,

                              letterSpacing:
                                part.letterSpacing ?? undefined,
                            }}
                          >
                            {word}
                          </span>

                          {shouldBreak && <br />}
                        </span>
                      );
                    })}
                  </span>
                );
              });
            })()}
          </Tag>

          {/* Description */}
          {description && (
            <p
              className={`
      transition-all
      duration-700
      delay-300
      leading-8
      ${isCenter
                  ? "mx-auto text-center"
                  : "mx-auto lg:mx-0 text-left lg:w-full"
                }
      ${isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
                }
      mt-2 lg:mt-2
    `}
              style={{
                color: textColor,
              }}
            >
              {description}
            </p>
          )}</div>}
    </div>
  );
};

export default Heading;
