import { Heart, Brain, Users, RefreshCw, Award, Shield, Target, Star, Compass, Sparkles } from 'lucide-react';

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  fullBio: string;
  image: string;
  color: string;
  specializations: string[];
  approach: string;
  coreValues: string[];
  linkedin?: string;
}

export const facultyData: FacultyMember[] = [
  {
    id: 'dr-ebunlomo-fawole',
    name: 'Dr. Ebunlomo Fawole',
    role: 'Counseling Psychologist',
    bio: 'Ph.D. in Counseling Psychology, specialist in NLP, PsychoTrauma, and Family Systems.',
    fullBio: 'Dr. Ebunlomo Fawole is a seasoned Counseling Psychologist with a Ph.D. and extensive expertise in Neuro-Linguistic Programming (NLP), PsychoTrauma, and Family Systems. With over 15 years of clinical experience, she has helped hundreds of individuals and families navigate complex emotional landscapes and achieve sustainable healing.',
    image: new URL('../Images/Faculty member 1.jpeg', import.meta.url).href,
    color: 'bg-primary',
    specializations: ['Clinical Psychology', 'Family Systems Therapy', 'Trauma Recovery', 'NLP Master Practitioner'],
    approach: 'Integrative therapeutic approach blending cognitive-behavioral techniques with systemic family therapy and trauma-informed care.',
    coreValues: ['Empathy', 'Professionalism', 'Integrity', 'Wholeness', 'Resilience'],
    linkedin: '#'
  },
  {
    id: 'temiloluwa-moronkeji',
    name: 'Temiloluwa Moronkeji',
    role: 'Social Worker & Family Therapist',
    bio: 'MSW, Sex Educator, and Ph.D. candidate specializing in relational dynamics.',
    fullBio: 'Temiloluwa Moronkeji is a Social Worker who is passionate about family therapy. She holds a Masters in Social Work and attributes her success in it to her Bachelor of Arts degree in Communication and Language Arts from The University of Ibadan. She is currently on her PhD research in Social Work. She is a leading relationship coach and sex educator, driven by her passion for helping people build healthy relationships and thriving marriages. With over a decade of experience, she is a certified practitioner with a wealth of knowledge and practical insight into the complex dynamics of relationships. She is : - A Certified Professional Relationship Coach with the Chartered Institute of Corporate Mentoring and Coaching Nigeria - Associate Practitioner of the Family System Engineering at the Institute of Family Engineering and Development - Brain child of Temi\'s Love Clinic - a successful relationship coaching initiative - Highly sought after sex educator and coach. Temiloluwa is also the Chairman of the Board of Trustees of the B.O.M.B. Foundation, a non-profit organization that provides support and resources for women\'s empowerment. The foundation hosts weekly training sessions on diverse topics such as relationships, family dynamics, and more. Temiloluwa\'s commitment to serving others extends beyond her work as a relationship coach. She is also the Director of His Heritage Home( Operated by Abundance Ministries) a non-profit organization that provides support and resources for vulnerable children, teenagers, and widows. This work is close to her heart, and she is willing to go above and beyond to make a difference in the lives of those she serves. Temiloluwa is passionate about making a difference in the lives of others, and her dedication to helping people find happiness and fulfilment in their relationships is evident in everything she does. With her wealth of knowledge and expertise, she is committed to making a positive impact on the world, one relationship at a time.',
    image: new URL('../Images/Faculty member 5.jpeg', import.meta.url).href,
    color: 'bg-accent',
    specializations: ['Professional Development', 'Client-Centered Care', 'Evidence-Based Practice'],
    approach: 'Client-centered, evidence-based therapeutic approach focused on healing and sustainable transformation.',
    coreValues: ['Compassion', 'Excellence', 'Integrity', 'Healing', 'Growth'],
    linkedin: '#'
  },
  {
    id: 'dr-josiah',
    name: 'Pharm. Dr. Josiah',
    role: 'Family Coach & CBT Therapist',
    bio: 'John Maxwell Team member, NLP practitioner, and family life expert.',
    fullBio: 'Pharm. Dr. Josiah is a multi-talented professional blending pharmaceutical expertise with deep insights into family life and cognitive behavioral therapy. As a member of the John Maxwell Team and a certified NLP practitioner, he brings a unique leadership-oriented approach to family dynamics and personal development.',
    image: new URL('../Images/Faculty member 7.jpeg', import.meta.url).href,
    color: 'bg-primary',
    specializations: ['Cognitive Behavioral Therapy', 'Leadership Coaching', 'Family Life Engineering', 'Pharmaceutical Wellness'],
    approach: 'Action-oriented coaching combined with cognitive restructuring to help families build resilient structures and healthy communication habits.',
    coreValues: ['Leadership', 'Clarity', 'Discipline', 'Innovation', 'Service'],
    linkedin: '#'
  },
  {
    id: 'clement-okafor',
    name: 'Clement Okafor',
    role: 'Career Counsellor',
    bio: 'CIPM member and Family Life Therapist with 20 years of youth ministry experience.',
    fullBio: 'Clement Okafor is a dedicated Career Counsellor and Family Life Therapist with two decades of experience in youth ministry and empowerment. A member of the Chartered Institute of Personnel Management (CIPM), he bridges the gap between professional career development and emotional stability.',
    image: new URL('../Images/Faculty member 4.jpeg', import.meta.url).href,
    color: 'bg-charcoal',
    specializations: ['Career Development', 'Youth Mentorship', 'Vocational Guidance', 'Family Therapy'],
    approach: 'Holistic career guidance that considers the individual\'s emotional health, family background, and long-term life goals.',
    coreValues: ['Mentorship', 'Patience', 'Vision', 'Authenticity', 'Excellence'],
    linkedin: '#'
  },
  {
    id: 'jane-vanessa-willie',
    name: 'Jane Vanessa Willie',
    role: 'Marriage & Family Therapist',
    bio: 'Clinical MH specialist and Mandela Washington Fellow.',
    fullBio: 'Jane Vanessa Willie is a Clinical Mental Health specialist and a prestigious Mandela Washington Fellow. Her work focuses on the intersection of mental health and family stability, bringing global best practices to families and communities worldwide.',
    image: new URL('../Images/Faculty member 2.jpeg', import.meta.url).href,
    color: 'bg-accent',
    specializations: ['Clinical Mental Health', 'Marriage Therapy', 'Global Leadership', 'Crisis Intervention'],
    approach: 'Evidence-based clinical therapy with a focus on empowering individuals within the marriage unit to achieve mutual growth.',
    coreValues: ['Inclusion', 'Global Perspective', 'Compassion', 'Justice', 'Healing'],
    linkedin: '#'
  },
  {
    id: 'abisola-odunaiya',
    name: 'Abisola Odunaiya',
    role: 'Youth Minister',
    bio: 'Mental Health certified author and youth empowerment specialist.',
    fullBio: 'Abisola Odunaiya is a dynamic Youth Minister and author with a strong foundation in mental health certification. She specializes in empowering the next generation to navigate the challenges of modern life with emotional intelligence and spiritual grounding.',
    image: new URL('../Images/Faculty member 3.jpeg', import.meta.url).href,
    color: 'bg-primary',
    specializations: ['Youth Empowerment', 'Mental Health Advocacy', 'Spiritual Mentorship', 'Creative Writing'],
    approach: 'Relatable and engaging mentorship that combines psychological principles with spiritual values to foster resilience in young people.',
    coreValues: ['Empowerment', 'Creativity', 'Faith', 'Honesty', 'Growth'],
    linkedin: '#'
  },
  {
    id: 'ayo-lawrence',
    name: 'Ayo Lawrence',
    role: 'Master FSE Practitioner',
    bio: 'Addictions & MH specialist, NLP, CBT, and certified Mediator.',
    fullBio: 'Ayo Lawrence is a Master Family Systems Engineering (FSE) practitioner with a diverse background in addiction recovery, mental health, and mediation. Certified in NLP and CBT, he provides comprehensive solutions for complex family and individual challenges.',
    image: new URL('../Images/Faculty member 6.jpeg', import.meta.url).href,
    color: 'bg-charcoal',
    specializations: ['Addiction Recovery', 'Conflict Mediation', 'Family Systems Engineering', 'CBT'],
    approach: 'Systemic intervention focused on identifying and restructuring dysfunctional patterns within families and individuals.',
    coreValues: ['Restoration', 'Neutrality', 'Expertise', 'Hope', 'Transformation'],
    linkedin: '#'
  },
  {
    id: 'blessing-odunaiya',
    name: 'Blessing Odunaiya',
    role: 'Lead Parenting Consultant',
    bio: 'Author and convener of major parenting conferences globally.',
    fullBio: 'Blessing Odunaiya is a renowned Parenting Consultant and author who has convened some of the most influential parenting conferences globally. Her work is dedicated to equipping parents with the tools to raise emotionally healthy and successful children in a changing world.',
    image: new URL('../Images/Faculty member 8.jpg', import.meta.url).href,
    color: 'bg-accent',
    specializations: ['Parenting Strategy', 'Child Development', 'Family Education', 'Public Speaking'],
    approach: 'Practical, research-backed parenting strategies that focus on building strong emotional bonds and intentional character development.',
    coreValues: ['Legacy', 'Intentionality', 'Wisdom', 'Love', 'Excellence'],
    linkedin: '#'
  }
];
