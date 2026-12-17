.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1245 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1245 demo

grafico:
	./bin/ara1245 grafico > assets/grafico.svg

serve:
	./bin/ara1245 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1245 grafico > /tmp/ara1245-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1245-grafico-check.svg
	./bin/ara1245 demo > /dev/null
	./bin/ara1245 analyze exemplo/fornecedores.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
