//! Проверяем имена из объявлений Rust. Буквы в формулах и примерах текста допустимы.
use std::path::Path;
use syn::visit::Visit;

#[derive(Default)]
struct ShortNames(Vec<String>);

impl ShortNames {
    fn check(&mut self, name: &syn::Ident) {
        let spelling = name.to_string();
        if spelling.trim_start_matches("r#").chars().count() == 1 {
            self.0.push(spelling);
        }
    }
}

impl<'source> Visit<'source> for ShortNames {
    fn visit_pat_ident(&mut self, binding: &'source syn::PatIdent) {
        self.check(&binding.ident);
        syn::visit::visit_pat_ident(self, binding);
    }

    fn visit_field(&mut self, field: &'source syn::Field) {
        if let Some(name) = &field.ident {
            self.check(name);
        }
        syn::visit::visit_field(self, field);
    }

    fn visit_const_param(&mut self, parameter: &'source syn::ConstParam) {
        self.check(&parameter.ident);
    }

    fn visit_type_param(&mut self, parameter: &'source syn::TypeParam) {
        self.check(&parameter.ident);
    }

    fn visit_macro(&mut self, invocation: &'source syn::Macro) {
        // Например, внутри assert! тоже бывают замыкания с параметрами.
        let parse_arguments = syn::punctuated::Punctuated::<syn::Expr, syn::Token![,]>::parse_terminated;
        if let Ok(arguments) = syn::parse::Parser::parse2(parse_arguments, invocation.tokens.clone()) {
            for argument in &arguments {
                self.visit_expr(argument);
            }
        }
    }
}

fn inspect(directory: &Path, violations: &mut Vec<String>) {
    for entry in std::fs::read_dir(directory).unwrap() {
        let path = entry.unwrap().path();
        if path.is_dir() {
            inspect(&path, violations);
        } else if path.extension().is_some_and(|extension| extension == "rs") {
            let code = std::fs::read_to_string(&path).unwrap();
            let mut names = ShortNames::default();
            names.visit_file(&syn::parse_file(&code).unwrap());
            if !names.0.is_empty() {
                names.0.sort();
                names.0.dedup();
                violations.push(format!("{} — дай понятные имена вместо {:?}", path.display(), names.0));
            }
        }
    }
}

#[test]
fn lesson_variables_have_descriptive_names() {
    let root = Path::new(env!("CARGO_MANIFEST_DIR")).parent().unwrap();
    let mut checked = 0;
    let mut violations = Vec::new();
    for entry in std::fs::read_dir(root).unwrap() {
        let directory = entry.unwrap().path();
        let name = directory.file_name().unwrap().to_string_lossy();
        if name.starts_with('l')
            && name.get(1..4).is_some_and(|digits| digits.bytes().all(|byte| byte.is_ascii_digit()))
            && directory.join("Cargo.toml").is_file()
        {
            for folder in ["src", "tests", "examples"] {
                let path = directory.join(folder);
                if path.is_dir() {
                    inspect(&path, &mut violations);
                    checked += 1;
                }
            }
        }
    }
    assert!(checked > 0);
    violations.sort();
    assert!(violations.is_empty(), "{}", violations.join("\n"));
}

#[test]
fn distinguish_names_from_math_and_ignored_values() {
    let code = r#"fn example<const N: usize>(x: usize) {
        let (_, y) = (0, x);
        assert!([1].iter().all(|v| *v == y));
        println!("a + b");
    }"#;
    let mut names = ShortNames::default();
    names.visit_file(&syn::parse_file(code).unwrap());
    assert_eq!(names.0, ["N", "x", "y", "v"]);
}
