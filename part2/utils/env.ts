import 'dotenv/config';

function required(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(
      `Missing required environment variable: ${name}`
    );
  }

  return value;
}

export const env = {
  email: required('TRUPEER_EMAIL'),
  password: required('TRUPEER_PASSWORD'),
  videoName:
    process.env.TRUPEER_VIDEO_NAME ??
    'Creating Pivot Tables in Excel',
};
