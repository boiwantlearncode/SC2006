# SC2006 Project

## Instructions to fellow group members

1. Download and install Node.js from https://nodejs.org/ if this is your first time using this app.

2. To get started, ensure that in your terminal (Mac) or command prompt (Windows) your current working directory is `PropertySearchApp`. You can check by running the command `pwd`.

3. Install the packages first using the following command:
```bash
npm i
```

4. To view the website, run the following command:
```bash 
npm run dev
```

Open the link shown in your terminal, e.g. [http://localhost:3000](http://localhost:3000), with your browser to see the result.

5. For simplicity, you only need to care about the files in the `src` directory. The pages that you see on the website are inside the `src/app` directory. The page auto-updates as you edit and save the file.

6. When you want to push changes to Github, i.e. share updates with other members, firstly ensure that you have the latest version of the website as other people may have pushed their own changes.
```bash
git pull
```
or

```bash
git fetch
```

You can switch branches using the command:
```bash
git checkout <branch name>
```

Then when you are up-to-date, push the changes to whichever branch with:
```bash
git push -u origin <branch name>
```
e.g.
```bash
git push -u origin main
```

You will likely need to authenticate your Github profile through git first.

## Whenever modify supabase tables, generate the updated types using the command below and place in `/lib` directory

Ensure logged in first by running 
```bash
npx supabase login
```
and then generate the type file
```bash
npx supabase gen types typescript --project-id "ckowutihbccobzhvwqig" --schema public > database.types.ts
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!
