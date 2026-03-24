export type QuestionType = 'yes-no' | 'rating-10' | 'agree-disagree';

export interface Question {
  id: number;
  text: string;
}

export interface AssessmentData {
  id: string;
  title: string;
  instruction: string;
  type: QuestionType;
  questions: Question[];
}

export const assessmentData: Record<string, AssessmentData> = {
  'marital-assessment': {
    id: 'marital-assessment',
    title: 'MARITAL ASSESSMENT TEST',
    instruction: 'Kindly answer a Yes/No to the following questions',
    type: 'yes-no',
    questions: [
      { id: 1, text: 'I am enjoying my marriage' },
      { id: 2, text: 'I am free to express my mind the way I\'d like to and I feel my spouse listens to me' },
      { id: 3, text: 'I had a wonderful childhood and I am free to air my opinions' },
      { id: 4, text: 'I had a wonderful teenage years and I was very confident of myself' },
      { id: 5, text: 'My single life was very exciting with no baggage of unresolved emotions and hurts' },
      { id: 6, text: 'My partner and I have no problem engaging in any form of household chores' },
      { id: 7, text: 'There is an alignment between my words, thoughts and actions' },
      { id: 8, text: 'I was brought up in a happy and settled family' },
      { id: 9, text: 'I don\'t have any struggle with any form of addiction or secrets that I am afraid to share' },
      { id: 10, text: 'My spouse and I were best of friends and had pleasant memories of our single years before marriage' },
      { id: 11, text: 'My spouse and I are still close friends and are able to bare our minds to each other' },
      { id: 12, text: 'I am able to easily forgive my spouse and move on in the spirit of unity' },
      { id: 13, text: 'Our home has a clear vision and values that is both known to us and everyone in our home' },
      { id: 14, text: 'We read virtually the same kind of books and listen to same kind of speakers and mentors' },
      { id: 15, text: 'Our sex life is fantastic and we are able to explore ourselves the way both of us desire' },
      { id: 16, text: 'We both know our love languages and personality types and accept each other the way we are' },
      { id: 17, text: 'We are able to resolve our differences without shouting on each other or any form of emotional or physical abuse' },
      { id: 18, text: 'My spouse is considerate when I am not able to meet up his/her expectations' },
      { id: 19, text: 'I am free to be me around my spouse and free to bare my mind without any fear of assault or misconception' },
      { id: 20, text: 'My spouse is the number 1 on my agenda before my kids, religious affiliation and work' },
      { id: 21, text: 'We have a marital coach we both respect and listen to at all times' },
      { id: 22, text: 'We have a family constitution that guides our conducts which we both respect' },
      { id: 23, text: 'We respect our in-laws but ensure they don\'t influence our marriage in any way outside the areas we have given them permission to interfere' },
      { id: 24, text: 'I am closer to my spouse and comfortable in his/her company than my siblings' },
      { id: 25, text: 'My spouse is very okay with friends I hang out with and has no issues over any of them' },
    ]
  },
  'love-language': {
    id: 'love-language',
    title: 'BASIC LOVE LANGUAGE EFFECTIVENESS TEST',
    instruction: 'Kindly complete this form by rating yourself against the statements below with 0 being the statement that least describes you and 10 being the statement that most describes your reality',
    type: 'rating-10',
    questions: [
      { id: 1, text: 'I feel unloved when I am talked down & could easily withdraw because I am highly sensitive to words especially from I truly love' },
      { id: 2, text: 'I love it when good words are used on me so that I would do anything to retain the person' },
      { id: 3, text: 'I am very good with words that I don\'t mind flattering people to make them feel good' },
      { id: 4, text: 'I love it when the person I love spoils me with gifts' },
      { id: 5, text: 'I love to spoil anyone I like with gifts as well because it is my way of telling them I always think about them' },
      { id: 6, text: 'I cherish and appreciate whatever people give to me once it is consistent even if it is not expensive' },
      { id: 7, text: 'I love it when I am cuddled because I feel loved when I am touched' },
      { id: 8, text: 'I could sometimes feel vulnerable & unhappy when I don\'t get the touch I want from my spouse' },
      { id: 9, text: 'I love to hold people close when they need me because it is my way of expressing affection' },
      { id: 10, text: 'I love it when my spouse helps me with whatever I am doing and I could feel unloved when he/she constantly declines' },
      { id: 11, text: 'I love to be there for others and can work my socks off just to be sure they are okay and things go well' },
      { id: 12, text: 'I have strong love and affection for people who can serve me faithfully without complaints' },
      { id: 13, text: 'I always want to be with my spouse because I miss him/her when we are not together' },
      { id: 14, text: 'My best moments are the times spent together with my spouse and I long for inseparable friendship' },
      { id: 15, text: 'I wish I could go everywhere with my spouse and sometimes feel bad when he/she has to go on trips we can\'t go together' },
    ]
  },
  'personality-discovery': {
    id: 'personality-discovery',
    title: 'PERSONALITY DISCOVERY TEST',
    instruction: 'Kindly complete this form by rating yourself against the statements below with 0 being the statement that least describes you and 10 being the statement that most describes your personality. You are allowed to choose between the range of 0-10.',
    type: 'rating-10',
    questions: [
      { id: 1, text: 'Many people think I am hard because I am blunt and my work rate is quite high' },
      { id: 2, text: 'I work so well under pressure and love to take risks and take on projects others think can\'t be done' },
      { id: 3, text: 'I love to take the lead wherever I find myself' },
      { id: 4, text: 'I love people and always want to make them happy. I forgive so easily even though I often don\'t get the same treatment from others but I trust nevertheless' },
      { id: 5, text: 'People notice me easily and love me because I tend to be the live wire of everywhere I find myself and can motivate people to get things done' },
      { id: 6, text: 'I dislike rules and regulations that promotes dogma and tradition because I know there are other ways to get the job done as against the expected norm' },
      { id: 7, text: 'I naturally hate to offend people so I may be slow to confront issues because I am waiting for the right time and the right way to do it' },
      { id: 8, text: 'People see me as a slow starter and they think I don\'t like change but I am steady, dependable, controlled, love to do things at my pace and one of the best listeners you can find' },
      { id: 9, text: 'I love to work from the background without making noise about my accomplishment, I love to relate with people in a warm manner and could withdraw to my shell when you become aggressive. I would rather allow peace reign than be confrontational' },
      { id: 10, text: 'I am perfectionism personified and can\'t stand disorganized people' },
      { id: 11, text: 'I love to work based on rules and regulations and believe people should be very serious about what they must do instead of wasting time playing around' },
      { id: 12, text: 'I could be critical because I want the best result; private because I really don\'t see the need to talk about myself, but high on details and must be convinced beyond every reasonable doubt' },
    ]
  },
  'belief-assessment': {
    id: 'belief-assessment',
    title: 'BELIEF ASSESSMENT TEST',
    instruction: 'Kindly rate each of the statements below to show what you believe by using any of \'Agree\' or \'Disagree\'',
    type: 'agree-disagree',
    questions: [
      { id: 1, text: 'I believe a man is superior to a woman and every woman must submit to a man' },
      { id: 2, text: 'I believe a husband is superior to his wife.' },
      { id: 3, text: 'I believe it is the duty of a woman to cook for the family' },
      { id: 4, text: 'I believe a real man must be the breadwinner and must provide for his family' },
      { id: 5, text: 'I believe the man should have the final say in every matter that concerns the family' },
      { id: 6, text: 'I believe a man and woman are the same and none is superior and both man and woman must submit one to another' },
      { id: 7, text: 'I believe a husband and a wife are teammates where the husband takes the lead by serving his family.' },
      { id: 8, text: 'I believe whoever cooks is a means to an end and anyone should be able to cook for the family.' },
      { id: 9, text: 'I believe both the man and the woman should work and whatever is brought in should collectively serve the interest of the family.' },
      { id: 10, text: 'I believe the final say in every matter should be based on our expertise in those areas of concern.' },
      { id: 11, text: 'I believe our family members should be able to come in anytime they like.' },
      { id: 12, text: 'I believe a man does not have to disclose what he earns to his wife.' },
      { id: 13, text: 'I believe a woman who questions what her husband does is disrespectful.' },
      { id: 14, text: 'I believe it is not proper for a wife to earn more than her husband because she may become proud.' },
      { id: 15, text: 'I believe a good husband must be able to control his wife and cut down her excesses so that she does not disrespect him.' },
      { id: 16, text: 'I believe family members must be able to pre-inform us before they show up to enable us plan.' },
      { id: 17, text: 'I believe whatever the couple earns must be open to everyone in the family and no one owns anything privately.' },
      { id: 18, text: 'I believe a good wife should hold her husband accountable and must be able to question his actions and decisions.' },
      { id: 19, text: 'I believe there is nothing wrong in a wife earning more than her husband because what they both bring in belongs to the family.' },
      { id: 20, text: 'A good man must respect his wife\'s individuality & promote her best interest in a way that she becomes the best she can ever be even if she becomes more famous than him' },
    ]
  }
};
