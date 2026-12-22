import {
  IsString,
  IsEnum,
  IsOptional,
  IsInt,
  IsBoolean,
  IsArray,
  IsDateString,
  IsUrl,
  Min,
  Max,
  Validate,
} from 'class-validator';
import { IsSafeHttpUrlConstraint } from '../../common/security/safe-url.constraint'; // Custom validator guarding against unsafe URLs (e.g. non-http(s) schemes)
import {
  ChallengeDifficulty,
  ChallengeType,
  ChallengeStatus,
} from '../entities/challenge.entity';

/**
 * CreateChallengeDto
 *
 * Request body for creating a new challenge. Validated with class-validator.
 *
 * Required fields: title, description, question, correctAnswer.
 * Everything else is optional and falls back to the defaults noted below.
 */
export class CreateChallengeDto {
  /** Short display name of the challenge. */
  @IsString()
  title: string;

  /** Longer explanation or context shown to the user. */
  @IsString()
  description: string;

  /** The prompt the user must answer. */
  @IsString()
  question: string;

  /** The expected answer. Matching behavior is controlled by `caseSensitive` and `fuzzyMatching`. */
  @IsString()
  correctAnswer: string;

  /** Answer format of the challenge. Defaults to TEXT. */
  @IsEnum(ChallengeType)
  @IsOptional()
  type?: ChallengeType = ChallengeType.TEXT;

  /** Difficulty level. Defaults to EASY. */
  @IsEnum(ChallengeDifficulty)
  @IsOptional()
  difficulty?: ChallengeDifficulty = ChallengeDifficulty.EASY;

  /** Publication status. Defaults to DRAFT so new challenges aren't visible until published. */
  @IsEnum(ChallengeStatus)
  @IsOptional()
  status?: ChallengeStatus = ChallengeStatus.DRAFT;

  /** ISO 8601 date-time when the challenge becomes available. */
  @IsDateString()
  @IsOptional()
  unlockTime?: string;

  /** ISO 8601 date-time after which the challenge is no longer available. */
  @IsDateString()
  @IsOptional()
  expiryTime?: string;

  /** Points awarded for a correct answer (1-1000). Defaults to 100. */
  @IsInt()
  @Min(1)
  @Max(1000)
  @IsOptional()
  points?: number = 100;

  /** Maximum number of answer attempts per user (1-10). Defaults to 3. */
  @IsInt()
  @Min(1)
  @Max(10)
  @IsOptional()
  maxAttempts?: number = 3;

  /** Maximum number of hints a user may reveal (0-5). Defaults to 3. */
  @IsInt()
  @Min(0)
  @Max(5)
  @IsOptional()
  maxHints?: number = 3;

  /** Hint texts, in the order they are revealed. Defaults to none. */
  @IsArray()
  @IsString({ each: true }) // Validate every array element as a string
  @IsOptional()
  hints?: string[] = [];

  /** Answer choices, used for multiple-choice challenges. */
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  multipleChoiceOptions?: string[];

  /**
   * Optional image shown with the challenge.
   * `require_tld: false` permits hosts like localhost for local development;
   * the custom constraint adds a safety check on top of the format check.
   */
  @IsOptional()
  @IsUrl({ require_tld: false })
  @Validate(IsSafeHttpUrlConstraint)
  imageUrl?: string;

  /** Whether answer matching distinguishes upper/lower case. Defaults to true. */
  @IsBoolean()
  @IsOptional()
  caseSensitive?: boolean = true;

  /** Whether near-miss answers (e.g. small typos) are accepted. Defaults to false. */
  @IsBoolean()
  @IsOptional()
  fuzzyMatching?: boolean = false;

  /** Sort position among challenges. Defaults to 0. */
  @IsInt()
  @IsOptional()
  order?: number = 0;

  /** Free-form extra data. Not validated beyond being optional. */
  @IsOptional()
  metadata?: Record<string, any>;
}
