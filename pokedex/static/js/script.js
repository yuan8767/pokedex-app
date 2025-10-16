document.addEventListener('DOMContentLoaded', () => {
    // DOM 元素引用
    const pokemonListElement = document.getElementById('pokemon-list');
    const spriteElement = document.getElementById('pokemon-sprite');
    const nameElement = document.getElementById('pokemon-name');
    const idElement = document.getElementById('pokemon-id');
    const hintTextElement = document.getElementById('hint-text');
    const pokemonInfoElement = document.getElementById('pokemon-info');

    // ====================================================================
    // ▼▼▼ 修改这里 ▼▼▼
    // 定义要获取的宝可梦数量 (更新到第九世代结束是 1025)
    const POKEMON_COUNT = 1025;
    // ▲▲▲ 修改这里 ▲▲▲
    // ====================================================================

    /**
     * 从 PokeAPI 获取宝可梦数据
     */
    async function fetchPokemonList() {
        try {
            // 一次性获取所有宝可梦的数据
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${POKEMON_COUNT}`);
            if (!response.ok) {
                throw new Error('网络响应错误');
            }
            const data = await response.json();
            displayPokemonList(data.results);
        } catch (error) {
            console.error('获取宝可梦列表失败:', error);
            hintTextElement.textContent = '无法加载数据';
        }
    }

    /**
     * 在左侧列表中显示宝可梦
     * @param {Array} pokemonList - 包含宝可梦名字和URL的数组
     */
    function displayPokemonList(pokemonList) {
        pokemonListElement.innerHTML = ''; // 清空列表
        pokemonList.forEach((pokemon, index) => {
            const listItem = document.createElement('li');
            listItem.textContent = `${index + 1}. ${pokemon.name}`;
            listItem.dataset.url = pokemon.url; // 将宝可梦的API URL存储在data属性中
            pokemonListElement.appendChild(listItem);
        });
    }

    /**
     * 获取并显示单个宝可梦的详细信息
     * @param {string} url - 宝可梦的API URL
     */
    async function fetchAndDisplayPokemonDetails(url) {
        try {
            // 显示加载中的提示
            hintTextElement.textContent = '加载中...';
            hintTextElement.classList.remove('hidden');
            spriteElement.classList.add('hidden');
            pokemonInfoElement.style.display = 'none';

            const response = await fetch(url);
            if (!response.ok) {
                throw new Error('网络响应错误');
            }
            const data = await response.json();
            
            // 隐藏提示文字，显示宝可梦图像和信息
            hintTextElement.classList.add('hidden');
            spriteElement.classList.remove('hidden');
            pokemonInfoElement.style.display = 'block';

            // 获取动画精灵图，优先找黑白版的动画，更有复古感
            // 对于新世代宝可梦，这个路径可能为空，所以需要一个好的备用方案
            const animatedSprite = data.sprites.versions['generation-v']['black-white'].animated.front_default;
            
            // 如果没有复古动画，就使用官方默认图（通常也是动态的 GIF）
            spriteElement.src = animatedSprite || data.sprites.front_default; 

            // 更新信息
            nameElement.textContent = data.name;
            idElement.textContent = `#${data.id.toString().padStart(4, '0')}`; // ID可能超过3位数，扩展到4位

        } catch (error) {
            console.error('获取宝可梦详情失败:', error);
            hintTextElement.textContent = '无法加载详情';
            hintTextElement.classList.remove('hidden');
        }
    }

    // 为宝可梦列表添加点击事件委托
    pokemonListElement.addEventListener('click', (event) => {
        // 确保点击的是 LI 元素
        if (event.target.tagName === 'LI') {
            const pokemonUrl = event.target.dataset.url;
            if (pokemonUrl) {
                fetchAndDisplayPokemonDetails(pokemonUrl);
            }
        }
    });

    // 初始化应用
    fetchPokemonList();
});